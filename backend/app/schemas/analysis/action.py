from typing import Optional
from pydantic import BaseModel


class ActionItemResponse(BaseModel):
    id: str
    document_id: str
    action_text: str
    assignee: Optional[str] = None
    is_completed: bool = False
