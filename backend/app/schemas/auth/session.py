from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class SessionResponse(BaseModel):
    id: str
    user_id: str
    user_agent: Optional[str]
    ip_address: Optional[str]
    is_active: bool
    expires_at: datetime
