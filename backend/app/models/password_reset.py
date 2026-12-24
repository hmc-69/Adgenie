from sqlalchemy import Column, DateTime, ForeignKey, Integer, String

from app.database import Base


class PasswordReset(Base):
    """One active link per account. Keep the version after consuming a link."""

    __tablename__ = "password_resets"

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    digest = Column(String(64), unique=True)
    expires_at = Column(DateTime)
    session_version = Column(Integer, nullable=False, default=0)
