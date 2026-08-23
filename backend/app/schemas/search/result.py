from typing import List, Optional
from pydantic import BaseModel


class SearchResultItem(BaseModel):
    document_id: str
    title: str
    snippet: str
    score: float


class SearchResultResponse(BaseModel):
    query: str
    results: List[SearchResultItem]
