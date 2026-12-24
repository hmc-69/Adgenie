import hashlib
import logging
import os
import secrets
import smtplib
import ssl
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from threading import Lock
from time import monotonic
from urllib.parse import urlsplit

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.password_reset import PasswordReset
from app.models.user import User

logger = logging.getLogger(__name__)
_attempts = {}
_lock = Lock()
_LOOPBACK = {"localhost", "127.0.0.1", "::1"}


def limit(key: str, maximum: int):
    """Fixed 15-minute windows for a single API process."""
    now = monotonic()
    with _lock:
        if len(_attempts) >= 4096:
            for stale in [k for k, (_, end) in _attempts.items() if end <= now]:
                del _attempts[stale]
        count, end = _attempts.get(key, (0, now + 900))
        if end <= now:
            count, end = 0, now + 900
        if count >= maximum or (key not in _attempts and len(_attempts) >= 4096):
            raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
        _attempts[key] = count + 1, end


def utc_now():
    return datetime.now(timezone.utc).replace(tzinfo=None)


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def prepare_mail():
    """Check availability before accepting a request, independent of account lookup."""
    client = None
    try:
        host = os.environ["SMTP_HOST"].strip()
        sender = os.environ["SMTP_FROM"].strip()
        origin = os.environ["RESET_FRONTEND_URL"].strip().rstrip("/")
        url = urlsplit(origin)
        if not url.hostname or url.username or url.query or url.fragment or url.path:
            raise ValueError()
        if url.scheme != "https" and not (url.scheme == "http" and url.hostname in _LOOPBACK):
            raise ValueError()
        minutes = int(os.getenv("RESET_TOKEN_MINUTES", "30"))
        if not host or "@" not in sender or not 1 <= minutes <= 1440:
            raise ValueError()
        message = EmailMessage()
        message["From"] = sender
        message["Subject"] = "Reset your AdGenie password"
        mode = os.getenv("SMTP_SECURITY", "starttls")
        port = int(os.getenv("SMTP_PORT", "587"))
        username = os.getenv("SMTP_USERNAME")
        password = os.getenv("SMTP_PASSWORD")
        if bool(username) != bool(password) or not 1 <= port <= 65535:
            raise ValueError()
        if mode == "ssl":
            client = smtplib.SMTP_SSL(host, port, timeout=5, context=ssl.create_default_context())
        elif mode == "starttls":
            client = smtplib.SMTP(host, port, timeout=5)
            client.starttls(context=ssl.create_default_context())
        elif mode == "local" and host in _LOOPBACK and not username:
            client = smtplib.SMTP(host, port, timeout=5)
        else:
            raise ValueError()
        if username:
            client.login(username, password)
        if client.noop()[0] != 250:
            raise ValueError()
        return client, message, origin, minutes
    except (KeyError, ValueError, OSError, OverflowError, smtplib.SMTPException):
        if client:
            client.close()
        raise HTTPException(503, "Password recovery email is currently unavailable.") from None


def deliver(bind, email, client, message, origin, minutes):
    """Background task with its own transaction. Never log SMTP payloads."""
    try:
        with Session(bind) as db:
            user = db.query(User).filter_by(email=email).with_for_update().first()
            if not user:
                return
            token = secrets.token_urlsafe(32)
            row = db.get(PasswordReset, user.id) or PasswordReset(user_id=user.id)
            row.digest = digest(token)
            row.expires_at = utc_now() + timedelta(minutes=minutes)
            db.add(row)
            message["To"] = user.email
            message.set_content(
                f"Reset your AdGenie password within {minutes} minutes:\n"
                f"{origin}/reset-password#token={token}\n\n"
                "If you did not request this, ignore this email."
            )
            db.flush()
            client.send_message(message)
            db.commit()
    except Exception:
        logger.error("Recovery delivery failed. Check SMTP and database availability.")
    finally:
        client.close()


def session_version(db, user_id):
    record = db.get(PasswordReset, user_id)
    return record.session_version if record else 0


def reset_password(db, token, password):
    # Lock the same account as delivery before checking the current link again.
    fingerprint = digest(token)
    user_id = db.query(PasswordReset.user_id).filter_by(digest=fingerprint).scalar()
    invalid = HTTPException(400, "This link is invalid, expired or already used.")
    if user_id is None:
        raise invalid
    user = db.query(User).filter_by(id=user_id).with_for_update().first()
    row = db.query(PasswordReset).filter_by(user_id=user_id, digest=fingerprint).with_for_update().first()
    if not user or not row or not row.expires_at or row.expires_at <= utc_now():
        raise invalid
    user.password_hash = hash_password(password)
    row.digest = row.expires_at = None
    row.session_version += 1
    db.commit()
