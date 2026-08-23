from fastapi import APIRouter
from app.schemas.common import ResponseModel
from app.schemas.chat.request import ChatRequest
from app.schemas.chat.response import ChatResponse

router = APIRouter()


@router.post("/", response_model=ResponseModel[ChatResponse])
async def chat(body: ChatRequest):
    return ResponseModel(data=ChatResponse(
        conversation_id=body.conversation_id or "conv-new",
        reply=f"Response to: {body.message}"
    ))
