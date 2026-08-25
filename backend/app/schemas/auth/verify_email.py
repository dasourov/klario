from pydantic import BaseModel, EmailStr, Field


class VerifyEmailRequest(BaseModel):
    token: str = Field(..., min_length=1, max_length=255)


class ResendVerificationRequest(BaseModel):
    email: EmailStr
