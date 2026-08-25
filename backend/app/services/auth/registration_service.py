from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import UserAlreadyExistsException
from app.core.security import hash_password
from app.models.user import User
from app.schemas.auth.register import RegisterRequest, RegisterResponse
from app.services.auth.email_verification_service import EmailVerificationService
from app.services.auth.password_service import validate_password_strength


class RegistrationService:
    @staticmethod
    async def register_user(db: AsyncSession, request: RegisterRequest) -> RegisterResponse:
        """Process user registration."""
        normalized_email = request.email.strip().lower()

        # Validate password strength
        validate_password_strength(request.password)

        # Check existing user
        result = await db.execute(select(User).where(User.email == normalized_email))
        existing_user = result.scalar_one_or_none()

        if existing_user:
            raise UserAlreadyExistsException("An account with this email address already exists.")

        # Hash password using Argon2id
        hashed_pwd = hash_password(request.password)

        # Create User
        user = User(
            email=normalized_email,
            password_hash=hashed_pwd,
            full_name=request.full_name,
            is_active=True,
            email_verified=False,
        )
        db.add(user)
        await db.flush()

        # Generate & send email verification token
        await EmailVerificationService.create_and_send_verification_token(db, user)

        await db.commit()
        await db.refresh(user)

        return RegisterResponse(
            id=user.id,
            email=user.email,
            email_verified=user.email_verified,
            message="Registration successful. Please check your email to verify your account.",
        )
