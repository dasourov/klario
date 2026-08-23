from typing import Optional
from pydantic import BaseModel


class SearchQueryRequest(BaseModel):
    query: str
    limit: int = 10
    category_id: Optional[str] = None
