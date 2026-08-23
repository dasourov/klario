from typing import Optional
from pydantic import BaseModel


class AnalysisSummaryResponse(BaseModel):
    document_id: str
    summary: Optional[str] = None
    language: Optional[str] = None
    sentiment: Optional[str] = None
