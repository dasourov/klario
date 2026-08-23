class PasswordResetService:
    async def request_reset(self, email: str) -> str:
        return "reset_token"

    async def reset_password(self, token: str, new_password: str) -> bool:
        return True
