from fastapi import APIRouter

from app.schemas.assistant import (
    AssistantRequest,
    AssistantResponse,
)
from app.services.assistant import get_assistant_response


router = APIRouter(
    prefix="/api/assistant",
    tags=["Assistant"],
)


@router.post(
    "/chat",
    response_model=AssistantResponse,
)
def chat_with_assistant(payload: AssistantRequest):
    return get_assistant_response(payload.message)