from pydantic import BaseModel


class DocumentFileResponse(BaseModel):
    id: str
    document_id: str
    file_name: str
    file_path: str
    mime_type: str
    size: int
