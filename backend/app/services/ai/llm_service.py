from app.core.config import settings


class LLMService:
    async def generate_response(self, prompt: str, system_message: str = "You are a helpful assistant.") -> str:
        return f"AI response to: {prompt}"
