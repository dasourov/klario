from fastapi import APIRouter
from app.schemas.common import ResponseModel

router = APIRouter()


@router.get("/{document_id}/files", response_model=ResponseModel[list])
async def get_document_files(document_id: str):
    return ResponseModel(data=[])
