from fastapi import APIRouter
from app.schemas.common import ResponseModel

router = APIRouter()


@router.get("/health", response_model=ResponseModel[dict])
async def health_check():
    return ResponseModel(data={"status": "ok", "service": "klario-backend"})
