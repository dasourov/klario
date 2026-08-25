from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.services.auth.session_service import SessionService


class LogoutService:
    @staticmethod
    async def logout_current_session(db: AsyncSession, raw_refresh_token: Optional[str]) -> None:
        """Revoke current refresh token session if token is provided."""
        if raw_refresh_token:
            await SessionService.revoke_session(db, raw_refresh_token)

    @staticmethod
    async def logout_all_sessions(db: AsyncSession, user_id: str) -> None:
        """Revoke all sessions for the given user."""
        await SessionService.revoke_all_user_sessions(db, user_id)
