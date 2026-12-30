
import httpx

from fastapi import APIRouter, HTTPException

from app.services.github import get_github_overview

router = APIRouter(
    prefix="/api/github",
    tags=["GitHub"],
)


@router.get("/overview")
async def github_overview():
    try:
        return await get_github_overview()

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail="GitHub API returned an error",
        ) from error

    except httpx.RequestError as error:
        raise HTTPException(
            status_code=503,
            detail="Unable to reach GitHub API",
        ) from error
