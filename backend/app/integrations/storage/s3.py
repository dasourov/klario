class S3StorageProvider:
    async def upload_file(self, file_name: str, file_data: bytes) -> str:
        return f"s3://bucket/{file_name}"
