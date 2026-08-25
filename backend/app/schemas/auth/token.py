from typing import Optional
from pydantic import BaseModel


class TokenPayload(BaseModel):
    sub: str
    token_type: str = "access"
    exp: int
    iat: int
    jti: Optional[str] = None
