from typing import List, Optional
from pydantic import BaseModel


class ChatResponse(BaseModel):
    conversation_id: str
    reply: str
    citations: Optional[List[str]] = None
