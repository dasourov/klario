from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.repositories.document import DocumentRepository
from app.models.document import Document


class DocumentService:
    def __init__(self, db: AsyncSession):
        self.doc_repo = DocumentRepository(db)

    async def get_user_documents(self, user_id: str, skip: int = 0, limit: int = 100) -> List[Document]:
        return await self.doc_repo.get_by_user(user_id, skip, limit)

    async def get_document(self, document_id: str) -> Optional[Document]:
        return await self.doc_repo.get(document_id)
