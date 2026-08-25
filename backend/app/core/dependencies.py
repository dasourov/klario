from typing import AsyncGenerator, Optional
from fastapi import Depends, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import InactiveUserException, UnauthenticatedException
from app.core.security import verify_access_token
from app.db.session import AsyncSessionLocal
from app.models.user import User


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency that provides an async database session."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


def extract_token_from_request(request: Request) -> Optional[str]:
    """Extract access token from HttpOnly cookie or Authorization Bearer header."""
    # 1. Try HttpOnly cookie
    cookie_token = request.cookies.get("access_token")
    if cookie_token:
        return cookie_token

    # 2. Try Authorization header
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        return auth_header.split(" ", 1)[1]

    return None


async def get_current_user(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> User:
    """Dependency to extract and validate the authenticated user from access token."""
    token = extract_token_from_request(request)
    if not token:
        raise UnauthenticatedException()

    payload = verify_access_token(token)
    if not payload or not payload.sub:
        raise UnauthenticatedException("Invalid or expired access token")

    result = await db.execute(select(User).where(User.id == payload.sub))
    user = result.scalar_one_or_none()

    if not user:
        raise UnauthenticatedException("User no longer exists")

    return user


async def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Dependency to verify that the current user is active."""
    if not current_user.is_active:
        raise InactiveUserException()
    return current_user


async def get_current_user_id(
    current_user: User = Depends(get_current_active_user),
) -> str:
    """Dependency to return authenticated active user's ID."""
    return current_user.id
