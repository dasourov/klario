from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.schemas.auth.register import RegisterRequest
from app.schemas.auth.login import LoginRequest, TokenResponse
from app.schemas.auth.user import UserResponse
from app.schemas.common import ResponseModel
from app.services.auth.registration_service import RegistrationService
from app.services.auth.authentication_service import AuthenticationService

router = APIRouter()


@router.post("/register", response_model=ResponseModel[UserResponse])
async def register(body: RegisterRequest, db: AsyncSession = Depends(get_db)):
    reg_service = RegistrationService(db)
    user = await reg_service.register(body.email, body.password, body.full_name)
    return ResponseModel(data=UserResponse(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        is_active=user.is_active,
        is_verified=user.is_verified,
        role=user.role,
        created_at=user.created_at
    ))


@router.post("/login", response_model=TokenResponse)
async def login(body: LoginRequest, db: AsyncSession = Depends(get_db)):
    auth_service = AuthenticationService(db)
    token = await auth_service.authenticate(body.email, body.password)
    return TokenResponse(access_token=token)
