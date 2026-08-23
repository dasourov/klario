from app.services.auth.authentication_service import AuthenticationService


class LoginService:
    def __init__(self, auth_service: AuthenticationService):
        self.auth_service = auth_service

    async def login(self, email: str, password: str) -> str:
        return await self.auth_service.authenticate(email, password)
