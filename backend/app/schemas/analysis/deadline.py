from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class DeadlineResponse(BaseModel):
    id: str
    document_id: str
    title: str
    deadline_date: datetime
    description: Optional[str] = None
