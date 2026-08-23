class SignedUrlService:
    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        return f"https://storage.example.com/{file_path}?token=signed"
