from pydantic import BaseModel


class ClassificationResponse(BaseModel):
    document_id: str
    category_name: str
    confidence_score: float
