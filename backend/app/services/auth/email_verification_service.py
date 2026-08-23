class EmailVerificationService:
    async def send_verification(self, user_id: str) -> str:
        return "verification_token"

    async def verify(self, token: str) -> bool:
        return True
