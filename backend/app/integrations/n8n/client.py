import httpx
from app.core.config import settings


class N8NClient:
    def __init__(self, webhook_url: str = None):
        self.webhook_url = webhook_url or settings.N8N_WEBHOOK_URL

    async def trigger_workflow(self, workflow_name: str, payload: dict) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.post(f"{self.webhook_url}/{workflow_name}", json=payload)
            return response.json() if response.status_code == 200 else {}
