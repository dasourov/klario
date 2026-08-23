from fastapi import APIRouter, Depends
from app.core.dependencies import get_current_user_id
from app.schemas.common import ResponseModel

router = APIRouter()


@router.get("/me", response_model=ResponseModel[dict])
async def get_current_user(user_id: str = Depends(get_current_user_id)):
    return ResponseModel(data={"user_id": user_id})
