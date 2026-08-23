from typing import Optional
from pydantic import BaseModel


class DocumentCreateRequest(BaseModel):
    title: str
    description: Optional[str] = None
    category_id: Optional[str] = None
