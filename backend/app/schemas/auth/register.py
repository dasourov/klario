from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    full_name: Optional[str] = Field(None, max_length=255)


class RegisterResponse(BaseModel):
    id: str
    email: EmailStr
    email_verified: bool
    message: str = "Registration successful. Please check your email to verify your account."
