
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
        response = error.response
        print(
            "GitHub error:",
            response.status_code,
            error.request.url,
            response.text[:300],
            "remaining:", response.headers.get("x-ratelimit-remaining"),
            flush=True,
        )
        raise HTTPException(
            status_code=502,
            detail=f"GitHub API returned {response.status_code}",
        ) from error

    except httpx.RequestError as error:
        raise HTTPException(
            status_code=503,
            detail="Unable to reach GitHub API",
        ) from error
