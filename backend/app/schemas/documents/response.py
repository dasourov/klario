from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class DocumentResponse(BaseModel):
    id: str
    user_id: str
    category_id: Optional[str] = None
    title: str
    description: Optional[str] = None
    status: str
    file_path: str
    file_type: str
    file_size: int
    created_at: datetime
    updated_at: datetime
