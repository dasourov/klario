import secrets
from datetime import datetime, timedelta, timezone
from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.exceptions import InvalidTokenException
from app.core.security import hash_token
from app.integrations.email.provider import get_email_provider
from app.models.email_verification import EmailVerificationToken
from app.models.user import User


def ensure_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


class EmailVerificationService:
    @staticmethod
    async def create_and_send_verification_token(db: AsyncSession, user: User) -> str:
        """Generate a single-use 6-digit verification code, hash it, store in DB, and send email."""
        # Generate 6-digit numeric code e.g. 749210
        raw_code = f"{secrets.randbelow(900000) + 100000:06d}"
        token_hash = hash_token(raw_code)
        expires_at = datetime.now(timezone.utc) + timedelta(hours=settings.EMAIL_VERIFICATION_TOKEN_EXPIRE_HOURS)

        verification_record = EmailVerificationToken(
            user_id=user.id,
            token_hash=token_hash,
            expires_at=expires_at,
        )
        db.add(verification_record)
        await db.flush()

        email_provider = get_email_provider()
        await email_provider.send_verification_email(user.email, raw_code)

        return raw_code

    @staticmethod
    async def verify_email(db: AsyncSession, raw_token: str) -> User:
        """Validate token/code, mark token used, set user email_verified = True."""
        clean_token = raw_token.strip()
        token_h = hash_token(clean_token)

        result = await db.execute(
            select(EmailVerificationToken).where(EmailVerificationToken.token_hash == token_h)
        )
        verification_token = result.scalar_one_or_none()

        if not verification_token:
            raise InvalidTokenException("Invalid verification code. Please check your email and try again.")

        if verification_token.used_at is not None:
            raise InvalidTokenException("This verification code has already been used.")

        now = datetime.now(timezone.utc)
        if ensure_utc(verification_token.expires_at) < now:
            raise InvalidTokenException("Verification code has expired. Please request a new code.")

        # Mark token as used
        verification_token.used_at = now

        # Fetch and verify user
        user_result = await db.execute(select(User).where(User.id == verification_token.user_id))
        user = user_result.scalar_one_or_none()

        if not user:
            raise InvalidTokenException("Associated user no longer exists.")

        user.email_verified = True
        await db.commit()
        await db.refresh(user)

        return user

    @staticmethod
    async def resend_verification_email(db: AsyncSession, email: str) -> None:
        """Resend verification email if user exists and is unverified."""
        normalized_email = email.strip().lower()
        result = await db.execute(select(User).where(User.email == normalized_email))
        user = result.scalar_one_or_none()

        if user and not user.email_verified:
            await EmailVerificationService.create_and_send_verification_token(db, user)
            await db.commit()
