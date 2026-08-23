from fastapi import APIRouter
from app.schemas.common import ResponseModel

router = APIRouter()


@router.get("/{document_id}/analysis", response_model=ResponseModel[dict])
async def get_analysis(document_id: str):
    return ResponseModel(data={"document_id": document_id, "summary": "Analysis placeholder"})
