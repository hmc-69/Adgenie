import os
import secrets
import unittest
from datetime import timedelta
from unittest.mock import patch

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.core.security import create_access_token
from app.database import Base, get_db
from app.main import app
from app.models.password_reset import PasswordReset
from app.services import recovery


class AuthenticationTests(unittest.TestCase):
    def setUp(self):
        engine = create_engine("sqlite://", poolclass=StaticPool,
                               connect_args={"check_same_thread": False})
        Base.metadata.create_all(engine)
        self.addCleanup(engine.dispose)

        def session():
            with Session(engine) as db:
                yield db

        self.engine = engine
        app.dependency_overrides[get_db] = session
        self.addCleanup(app.dependency_overrides.pop, get_db)
        self.enterContext(patch.object(settings, "JWT_SECRET_KEY", secrets.token_urlsafe(48)))
        self.enterContext(patch.object(recovery, "_attempts", {}))
        self.enterContext(patch.dict(os.environ, SMTP_SECURITY="local", SMTP_HOST="127.0.0.1",
                                     SMTP_FROM="studio@example.org", SMTP_USERNAME="", SMTP_PASSWORD="",
                                     SMTP_PORT="1025", RESET_FRONTEND_URL="http://localhost:5173",
                                     RESET_TOKEN_MINUTES="30"))
        self.mail = self.enterContext(patch.object(recovery.smtplib, "SMTP")).return_value
        self.mail.noop.return_value = (250, b"OK")
        self.api = TestClient(app)
        self.addCleanup(self.api.close)
        self.email = {"email": "studio@example.org"}
        self.credentials = dict(self.email, password=secrets.token_urlsafe(16))
        self.registration = dict(self.credentials, name="Studio")
        self.assertEqual(self.post("register", self.registration).status_code, 201)

    def post(self, path, body):
        return self.api.post("/api/auth/" + path, json=body)

    def link(self):
        result = self.post("forgot-password", self.email)
        self.assertEqual(result.status_code, 202)
        message = self.mail.send_message.call_args.args[0]
        token = message.get_content().split("#token=")[1].split()[0]
        self.assertNotIn(token, result.text)
        with Session(self.engine) as db:
            self.assertEqual(db.get(PasswordReset, 1).digest, recovery.digest(token))
        return token

    def profile(self, token):
        return self.api.get("/api/auth/me", headers={"Authorization": "Bearer " + token})

    def test_login_and_registration(self):
        self.assertEqual(self.post("register", self.registration).status_code, 400)
        for invalid in [dict(name=" "), dict(email="bad"), dict(password="tiny")]:
            self.assertEqual(self.post("register", self.registration | invalid).status_code, 422)
        self.assertEqual(self.post("login", dict(self.credentials, password="wrong")).status_code, 401)
        jwt = self.post("login", self.credentials).json()["access_token"]
        self.assertEqual(self.profile(jwt).json()["name"], "Studio")
        self.assertEqual(self.profile(create_access_token(1, timedelta(seconds=-10))).status_code, 401)
        self.assertEqual(self.post("logout", {}).status_code, 200)

    def test_reset_revokes_previous_links_and_sessions(self):
        jwt = self.post("login", self.credentials).json()["access_token"]
        old = self.link()
        token = self.link()
        new = secrets.token_urlsafe(16)
        for invalid in (old, secrets.token_urlsafe(32)):
            self.assertEqual(self.post("reset-password", dict(token=invalid, password=new)).status_code, 400)
        bad = self.post("reset-password", dict(token=token, password="tiny"))
        self.assertEqual(bad.status_code, 422)
        self.assertNotIn(token, bad.text)
        body = dict(token=token, password=new)
        self.assertEqual(self.post("reset-password", body).status_code, 200)
        self.assertEqual(self.post("reset-password", body).status_code, 400)
        self.assertEqual(self.profile(jwt).status_code, 401)
        self.assertEqual(self.post("login", self.credentials).status_code, 401)
        updated = self.post("login", dict(self.email, password=new)).json()["access_token"]
        self.assertEqual(self.profile(updated).status_code, 200)

    def test_expiry_and_validation_redaction(self):
        token = self.link()
        with Session(self.engine) as db:
            db.get(PasswordReset, 1).expires_at = recovery.utc_now() - timedelta(seconds=1)
            db.commit()
        result = self.post("reset-password", dict(token=token, password=secrets.token_urlsafe(12)))
        self.assertEqual(result.status_code, 400)
        missing = self.post("reset-password", dict(token=token))
        self.assertNotIn(token, missing.text)

    def test_generic_response_and_throttling(self):
        unknown = self.post("forgot-password", {"email": "unknown@example.org"})
        self.mail.send_message.assert_not_called()
        for _ in range(3):
            result = self.post("forgot-password", self.email)
            self.assertEqual(result.json(), unknown.json())
            self.assertEqual(result.status_code, unknown.status_code)
        self.assertEqual(self.post("forgot-password", self.email).status_code, 429)

    def test_unavailable(self):
        with patch.dict(os.environ, SMTP_HOST=""):
            self.assertEqual(self.post("forgot-password", self.email).status_code, 503)
        self.mail.noop.side_effect = OSError()
        self.assertEqual(self.post("forgot-password", self.email).status_code, 503)
