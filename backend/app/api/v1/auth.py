from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.dependencies import get_current_active_user, get_current_user, get_db
from app.core.exceptions import UnauthenticatedException
from app.core.security import create_access_token
from app.models.user import User
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    ResendVerificationRequest,
    ResetPasswordRequest,
    UserResponse,
    VerifyEmailRequest,
)
from app.services.auth.email_verification_service import EmailVerificationService
from app.services.auth.login_service import LoginService
from app.services.auth.logout_service import LogoutService
from app.services.auth.password_reset_service import PasswordResetService
from app.services.auth.registration_service import RegistrationService
from app.services.auth.session_service import SessionService

router = APIRouter(prefix="/auth", tags=["Authentication"])


def set_auth_cookies(response: Response, access_token: str, refresh_token: str) -> None:
    """Set secure HttpOnly cookies for access and refresh tokens."""
    cookie_kwargs = {
        "httponly": True,
        "secure": settings.COOKIE_SECURE,
        "samesite": settings.COOKIE_SAMESITE,
        "domain": settings.COOKIE_DOMAIN if settings.COOKIE_DOMAIN else None,
        "path": "/",
    }

    # Access Token Cookie
    response.set_cookie(
        key="access_token",
        value=access_token,
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        **cookie_kwargs,
    )

    # Refresh Token Cookie
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        **cookie_kwargs,
    )


def clear_auth_cookies(response: Response) -> None:
    """Clear access and refresh token HttpOnly cookies."""
    cookie_kwargs = {
        "httponly": True,
        "secure": settings.COOKIE_SECURE,
        "samesite": settings.COOKIE_SAMESITE,
        "domain": settings.COOKIE_DOMAIN if settings.COOKIE_DOMAIN else None,
        "path": "/",
    }
    response.delete_cookie(key="access_token", **cookie_kwargs)
    response.delete_cookie(key="refresh_token", **cookie_kwargs)


@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
async def register(
    request: RegisterRequest,
    db: AsyncSession = Depends(get_db),
):
    """User Registration endpoint."""
    return await RegistrationService.register_user(db, request)


@router.post("/verify-email", status_code=status.HTTP_200_OK)
async def verify_email(
    request: VerifyEmailRequest,
    db: AsyncSession = Depends(get_db),
):
    """Verify email address with single-use verification token."""
    user = await EmailVerificationService.verify_email(db, request.token)
    return {"message": "Email verified successfully. You can now sign in.", "email": user.email}


@router.post("/resend-verification", status_code=status.HTTP_200_OK)
async def resend_verification(
    request: ResendVerificationRequest,
    db: AsyncSession = Depends(get_db),
):
    """Resend email verification link."""
    await EmailVerificationService.resend_verification_email(db, request.email)
    return {"message": "If your email is registered and unverified, a new verification link has been sent."}


@router.post("/login", response_model=LoginResponse, status_code=status.HTTP_200_OK)
async def login(
    request_data: LoginRequest,
    request: Request,
    response: Response,
    db: AsyncSession = Depends(get_db),
):
    """User Login endpoint. Validates credentials, sets HttpOnly cookies."""
    user_agent = request.headers.get("user-agent")
    client_host = request.client.host if request.client else None

    user, access_token, refresh_token = await LoginService.login_user(
        db=db,
        request=request_data,
        user_agent=user_agent,
        ip_address=client_host,
    )

    # Set secure HttpOnly cookies
    set_auth_cookies(response, access_token, refresh_token)

    return LoginResponse(
        user=UserResponse.model_validate(user),
        message="Login successful",
    )


@router.get("/me", response_model=UserResponse, status_code=status.HTTP_200_OK)
async def get_me(
    current_user: User = Depends(get_current_active_user),
):
    """Get profile of current authenticated user."""
    return UserResponse.model_validate(current_user)


@router.post("/refresh", status_code=status.HTTP_200_OK)
async def refresh_tokens(
    request: Request,
    response: Response,
    db: AsyncSession = Depends(get_db),
):
    """Refresh session token and issue new access JWT and rotated refresh token."""
    raw_refresh_token = request.cookies.get("refresh_token")
    if not raw_refresh_token:
        # Fallback to header or body check if needed
        raise UnauthenticatedException("Refresh token cookie missing")

    user_agent = request.headers.get("user-agent")
    client_host = request.client.host if request.client else None

    new_refresh_token, session = await SessionService.rotate_session(
        db=db,
        raw_refresh_token=raw_refresh_token,
        user_agent=user_agent,
        ip_address=client_host,
    )

    # Create new access token
    new_access_token = create_access_token(user_id=session.user_id)

    # Set new secure HttpOnly cookies
    set_auth_cookies(response, new_access_token, new_refresh_token)

    return {"message": "Tokens refreshed successfully"}


@router.post("/logout", status_code=status.HTTP_200_OK)
async def logout(
    request: Request,
    response: Response,
    db: AsyncSession = Depends(get_db),
):
    """Logout endpoint. Revokes active session and clears cookies."""
    raw_refresh_token = request.cookies.get("refresh_token")
    await LogoutService.logout_current_session(db, raw_refresh_token)
    clear_auth_cookies(response)
    return {"message": "Logged out successfully"}


@router.post("/logout-all", status_code=status.HTTP_200_OK)
async def logout_all(
    response: Response,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Revoke all active sessions for current user across all devices."""
    await LogoutService.logout_all_sessions(db, current_user.id)
    clear_auth_cookies(response)
    return {"message": "All sessions logged out successfully"}


@router.post("/forgot-password", status_code=status.HTTP_200_OK)
async def forgot_password(
    request: ForgotPasswordRequest,
    db: AsyncSession = Depends(get_db),
):
    """Request password reset link. Returns generic response for user privacy."""
    message = await PasswordResetService.request_password_reset(db, request.email)
    return {"message": message}


@router.post("/verify-reset-code", status_code=status.HTTP_200_OK)
async def verify_reset_code(
    request: VerifyEmailRequest,
    db: AsyncSession = Depends(get_db),
):
    """Verify if 6-digit password reset code is valid and active before setting new password."""
    await PasswordResetService.validate_reset_code(db, request.token)
    return {"message": "Reset code is valid."}


@router.post("/reset-password", status_code=status.HTTP_200_OK)
async def reset_password(
    request: ResetPasswordRequest,
    db: AsyncSession = Depends(get_db),
):
    """Reset password using valid reset token."""
    message = await PasswordResetService.reset_password(db, request.token, request.new_password)
    return {"message": message}
