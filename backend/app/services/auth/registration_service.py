from sqlalchemy.ext.asyncio import AsyncSession
from app.core.security import get_password_hash
from app.db.repositories.user import UserRepository
from app.core.exceptions import ConflictException
from app.models.user import User


class RegistrationService:
    def __init__(self, db: AsyncSession):
        self.user_repo = UserRepository(db)

    async def register(self, email: str, password: str, full_name: str) -> User:
        existing = await self.user_repo.get_by_email(email)
        if existing:
            raise ConflictException("User with this email already exists")
        hashed_password = get_password_hash(password)
        return await self.user_repo.create({
            "email": email,
            "hashed_password": hashed_password,
            "full_name": full_name,
        })
