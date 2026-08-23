class StorageService:
    async def upload(self, file_bytes: bytes, filename: str) -> str:
        return f"uploads/{filename}"

    async def download(self, file_path: str) -> bytes:
        return b""
