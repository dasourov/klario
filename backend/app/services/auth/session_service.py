from datetime import datetime, timedelta, timezone
from typing import Optional, Tuple
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.exceptions import UnauthenticatedException
from app.core.security import generate_opaque_token, hash_token
from app.models.session import UserSession


def ensure_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


class SessionService:
    @staticmethod
    async def create_session(
        db: AsyncSession,
        user_id: str,
        user_agent: Optional[str] = None,
        ip_address: Optional[str] = None,
    ) -> Tuple[str, UserSession]:
        """Create a new session record and return raw refresh token along with session object."""
        raw_refresh_token = generate_opaque_token()
        token_h = hash_token(raw_refresh_token)
        expires_at = datetime.now(timezone.utc) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)

        session = UserSession(
            user_id=user_id,
            refresh_token_hash=token_h,
            expires_at=expires_at,
            user_agent=user_agent,
            ip_address=ip_address,
        )
        db.add(session)
        await db.flush()
        return raw_refresh_token, session

    @staticmethod
    async def rotate_session(
        db: AsyncSession,
        raw_refresh_token: str,
        user_agent: Optional[str] = None,
        ip_address: Optional[str] = None,
    ) -> Tuple[str, UserSession]:
        """Validate and rotate an existing refresh token, revoking old session and issuing a new one."""
        token_h = hash_token(raw_refresh_token)

        result = await db.execute(select(UserSession).where(UserSession.refresh_token_hash == token_h))
        session = result.scalar_one_or_none()

        if not session:
            raise UnauthenticatedException("Invalid refresh token")

        # Replay Attack Detection: If session was already revoked, revoke ALL user sessions
        if session.revoked_at is not None:
            await SessionService.revoke_all_user_sessions(db, session.user_id)
            await db.commit()
            raise UnauthenticatedException("Security alert: Refresh token replay detected. All sessions revoked.")

        now = datetime.now(timezone.utc)
        if ensure_utc(session.expires_at) < now:
            session.revoked_at = now
            await db.commit()
            raise UnauthenticatedException("Refresh token has expired. Please sign in again.")

        # Revoke previous session
        session.revoked_at = now

        # Issue new session with rotated refresh token
        new_raw_token, new_session = await SessionService.create_session(
            db=db,
            user_id=session.user_id,
            user_agent=user_agent or session.user_agent,
            ip_address=ip_address or session.ip_address,
        )

        await db.commit()
        return new_raw_token, new_session

    @staticmethod
    async def revoke_session(db: AsyncSession, raw_refresh_token: str) -> None:
        """Revoke a single session by refresh token."""
        token_h = hash_token(raw_refresh_token)
        now = datetime.now(timezone.utc)

        await db.execute(
            update(UserSession)
            .where(UserSession.refresh_token_hash == token_h, UserSession.revoked_at.is_(None))
            .values(revoked_at=now)
        )
        await db.commit()

    @staticmethod
    async def revoke_all_user_sessions(db: AsyncSession, user_id: str) -> None:
        """Revoke all active sessions for a user."""
        now = datetime.now(timezone.utc)
        await db.execute(
            update(UserSession)
            .where(UserSession.user_id == user_id, UserSession.revoked_at.is_(None))
            .values(revoked_at=now)
        )
        await db.commit()
