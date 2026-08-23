class UploadService:
    async def process_upload(self, file_data: bytes, file_name: str) -> str:
        return f"/uploads/{file_name}"
