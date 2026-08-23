class DocumentPermissionService:
    async def can_access(self, user_id: str, document_id: str) -> bool:
        return True
