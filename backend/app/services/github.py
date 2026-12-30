import asyncio
import os
import time

import httpx

from app.core.config import settings


CACHE_TTL = 300

_cache = {
    "data": None,
    "timestamp": 0,
}


async def get_github_overview():
    current_time = time.time()

    if (
        _cache["data"] is not None
        and current_time - _cache["timestamp"] < CACHE_TTL
    ):
        return _cache["data"]

    username = settings.github_username
    base_url = f"https://api.github.com/users/{username}"

    headers = {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }

    token = os.getenv("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"

    async with httpx.AsyncClient(
        timeout=10.0,
        headers=headers,
    ) as client:
        profile_response, repos_response, events_response = (
            await asyncio.gather(
                client.get(base_url),
                client.get(
                    f"{base_url}/repos",
                    params={"sort": "updated", "per_page": 8},
                ),
                client.get(
                    f"{base_url}/events/public",
                    params={"per_page": 15},
                ),
            )
        )

        profile_response.raise_for_status()
        repos_response.raise_for_status()
        events_response.raise_for_status()

    data = {
        "profile": profile_response.json(),
        "repos": repos_response.json(),
        "activity": events_response.json(),
    }

    _cache["data"] = data
    _cache["timestamp"] = time.time()

    return data