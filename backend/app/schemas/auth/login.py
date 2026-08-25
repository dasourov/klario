from pydantic import BaseModel, EmailStr
from app.schemas.auth.user import UserResponse


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    user: UserResponse
    message: str = "Login successful"
