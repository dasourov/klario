from fastapi import APIRouter
from app.api.v1 import (
    auth,
    users,
    documents,
    document_files,
    analysis,
    translations,
    actions,
    deadlines,
    categories,
    search,
    chat,
    notifications,
    health,
)

api_v1_router = APIRouter()

api_v1_router.include_router(health.router, tags=["Health"])
api_v1_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_v1_router.include_router(users.router, prefix="/users", tags=["Users"])
api_v1_router.include_router(documents.router, prefix="/documents", tags=["Documents"])
api_v1_router.include_router(document_files.router, prefix="/document-files", tags=["Document Files"])
api_v1_router.include_router(analysis.router, prefix="/analysis", tags=["Analysis"])
api_v1_router.include_router(translations.router, prefix="/translations", tags=["Translations"])
api_v1_router.include_router(actions.router, prefix="/actions", tags=["Actions"])
api_v1_router.include_router(deadlines.router, prefix="/deadlines", tags=["Deadlines"])
api_v1_router.include_router(categories.router, prefix="/categories", tags=["Categories"])
api_v1_router.include_router(search.router, prefix="/search", tags=["Search"])
api_v1_router.include_router(chat.router, prefix="/chat", tags=["Chat"])
api_v1_router.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
