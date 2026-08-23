from typing import Optional
from pydantic import BaseModel


class DocumentFilterParams(BaseModel):
    category_id: Optional[str] = None
    status: Optional[str] = None
    query: Optional[str] = None
    page: int = 1
    size: int = 20
