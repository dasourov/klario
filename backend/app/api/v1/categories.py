from fastapi import APIRouter
from app.schemas.common import ResponseModel

router = APIRouter()


@router.get("/", response_model=ResponseModel[list])
async def list_categories():
    return ResponseModel(data=[])
