from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.core.dependencies import get_current_user_id
from app.schemas.common import ResponseModel
from app.schemas.documents.response import DocumentResponse
from app.services.documents.document_service import DocumentService

router = APIRouter()


@router.get("/", response_model=ResponseModel[List[DocumentResponse]])
async def list_documents(
    skip: int = 0,
    limit: int = 100,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    doc_service = DocumentService(db)
    docs = await doc_service.get_user_documents(user_id, skip, limit)
    items = [
        DocumentResponse(
            id=d.id,
            user_id=d.user_id,
            category_id=d.category_id,
            title=d.title,
            description=d.description,
            status=d.status,
            file_path=d.file_path,
            file_type=d.file_type,
            file_size=d.file_size,
            created_at=d.created_at,
            updated_at=d.updated_at
        ) for d in docs
    ]
    return ResponseModel(data=items)
