from pydantic import BaseModel


class TranslationRequest(BaseModel):
    document_id: str
    target_language: str


class TranslationResponse(BaseModel):
    document_id: str
    target_language: str
    translated_text: str
