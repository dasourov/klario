from fastapi import APIRouter
from app.schemas.common import ResponseModel
from app.schemas.search.query import SearchQueryRequest
from app.schemas.search.result import SearchResultResponse

router = APIRouter()


@router.post("/", response_model=ResponseModel[SearchResultResponse])
async def search(body: SearchQueryRequest):
    return ResponseModel(data=SearchResultResponse(query=body.query, results=[]))
