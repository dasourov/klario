from fastapi import APIRouter
from app.schemas.common import ResponseModel

router = APIRouter()


@router.post("/translate", response_model=ResponseModel[dict])
async def translate_document(document_id: str, target_lang: str):
    return ResponseModel(data={"document_id": document_id, "translated_text": "Translated content"})
