class ChatService:
    async def chat(self, user_message: str, conversation_id: str = None) -> dict:
        return {
            "conversation_id": conversation_id or "conv-123",
            "reply": f"Response to: {user_message}",
            "citations": []
        }
