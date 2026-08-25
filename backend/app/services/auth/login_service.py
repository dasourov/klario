from datetime import datetime, timezone
from typing import Optional, Tuple
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import (
    InactiveUserException,
    InvalidCredentialsException,
    UnverifiedUserException,
)
from app.core.security import create_access_token, verify_password
from app.models.user import User
from app.schemas.auth.login import LoginRequest
from app.services.auth.session_service import SessionService


class LoginService:
    @staticmethod
    async def login_user(
        db: AsyncSession,
        request: LoginRequest,
        user_agent: Optional[str] = None,
        ip_address: Optional[str] = None,
    ) -> Tuple[User, str, str]:
        """Authenticate user and return (User, access_token, refresh_token)."""
        normalized_email = request.email.strip().lower()

        # Find user
        result = await db.execute(select(User).where(User.email == normalized_email))
        user = result.scalar_one_or_none()

        # Generic safe error to prevent user enumeration
        if not user or not verify_password(request.password, user.password_hash):
            raise InvalidCredentialsException()

        if not user.is_active:
            raise InactiveUserException("Your account is disabled. Please contact support.")

        if not user.email_verified:
            raise UnverifiedUserException("Please verify your email address before logging in.")

        # Create access JWT
        access_token = create_access_token(user_id=user.id)

        # Create refresh session
        refresh_token, _ = await SessionService.create_session(
            db=db,
            user_id=user.id,
            user_agent=user_agent,
            ip_address=ip_address,
        )

        # Update last_login_at
        user.last_login_at = datetime.now(timezone.utc)
        await db.commit()
        await db.refresh(user)

        return user, access_token, refresh_token
