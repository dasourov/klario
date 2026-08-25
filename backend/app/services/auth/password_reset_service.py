import secrets
from datetime import datetime, timedelta, timezone
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.exceptions import InactiveUserException, InvalidTokenException, UserNotFoundException
from app.core.security import hash_password, hash_token
from app.integrations.email.provider import get_email_provider
from app.models.password_reset import PasswordResetToken
from app.models.user import User
from app.services.auth.password_service import validate_password_strength
from app.services.auth.session_service import SessionService


def ensure_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


class PasswordResetService:
    @staticmethod
    async def request_password_reset(db: AsyncSession, email: str) -> str:
        """Generate a 6-digit reset code and send email. Raises UserNotFoundException if email is not registered."""
        normalized_email = email.strip().lower()

        result = await db.execute(select(User).where(User.email == normalized_email))
        user = result.scalar_one_or_none()

        if not user:
            raise UserNotFoundException("No registered account found with this email address. Please check your email or sign up.")

        if not user.is_active:
            raise InactiveUserException("This user account is inactive. Please contact support.")

        raw_code = f"{secrets.randbelow(900000) + 100000:06d}"
        token_h = hash_token(raw_code)
        expires_at = datetime.now(timezone.utc) + timedelta(minutes=settings.PASSWORD_RESET_TOKEN_EXPIRE_MINUTES)

        reset_record = PasswordResetToken(
            user_id=user.id,
            token_hash=token_h,
            expires_at=expires_at,
        )
        db.add(reset_record)
        await db.flush()

        email_provider = get_email_provider()
        await email_provider.send_password_reset_email(user.email, raw_code)
        await db.commit()

        return f"A 6-digit password reset code has been sent to {user.email}."

    @staticmethod
    async def validate_reset_code(db: AsyncSession, raw_token: str) -> bool:
        """Validate if reset code exists, is unexpired, and unused without consuming it yet."""
        clean_code = raw_token.strip()
        token_h = hash_token(clean_code)

        result = await db.execute(select(PasswordResetToken).where(PasswordResetToken.token_hash == token_h))
        reset_token = result.scalar_one_or_none()

        if not reset_token:
            raise InvalidTokenException("Invalid password reset code. Please check your email and try again.")

        if reset_token.used_at is not None:
            raise InvalidTokenException("This password reset code has already been used.")

        now = datetime.now(timezone.utc)
        if ensure_utc(reset_token.expires_at) < now:
            raise InvalidTokenException("Password reset code has expired. Please request a new reset code.")

        return True

    @staticmethod
    async def reset_password(db: AsyncSession, raw_token: str, new_password: str) -> str:
        """Validate reset code/token, update user password using Argon2id, and revoke all active sessions."""
        validate_password_strength(new_password)
        clean_code = raw_token.strip()
        token_h = hash_token(clean_code)

        result = await db.execute(select(PasswordResetToken).where(PasswordResetToken.token_hash == token_h))
        reset_token = result.scalar_one_or_none()

        if not reset_token:
            raise InvalidTokenException("Invalid password reset code. Please check your email and try again.")

        if reset_token.used_at is not None:
            raise InvalidTokenException("This password reset code has already been used.")

        now = datetime.now(timezone.utc)
        if ensure_utc(reset_token.expires_at) < now:
            raise InvalidTokenException("Password reset code has expired. Please request a new reset code.")

        user_result = await db.execute(select(User).where(User.id == reset_token.user_id))
        user = user_result.scalar_one_or_none()

        if not user:
            raise InvalidTokenException("Associated user no longer exists.")

        user.password_hash = hash_password(new_password)
        reset_token.used_at = now

        await SessionService.revoke_all_user_sessions(db, user.id)

        await db.commit()
        return "Password has been reset successfully. Please sign in with your new password."
