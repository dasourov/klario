class AuditService:
    async def log_event(self, user_id: str, action: str, resource_type: str, resource_id: str = None, details: dict = None):
        pass
