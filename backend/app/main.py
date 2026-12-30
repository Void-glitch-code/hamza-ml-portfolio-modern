
import logging

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.session import engine
from app.db.dependencies import get_db
from app.db.init_db import create_tables
from app.models.contact import ContactMessage
from app.schemas.contact import ContactCreate, ContactResponse
from app.api.github import router as github_router
from app.api.assistant import router as assistant_router


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.on_event("startup")
def startup():
    try:
        create_tables()
        logger.info("Database tables initialized successfully.")

    except SQLAlchemyError:
        logger.exception(
            "Database initialization failed. "
            "Starting API in degraded mode."
        )


@app.get("/health")
def health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected",
        }

    except SQLAlchemyError:
        logger.exception("Database health check failed.")

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "status": "degraded",
                "database": "unavailable",
            },
        )


@app.post(
    "/api/contact",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_contact(
    payload: ContactCreate,
    db: Session = Depends(get_db),
):
    contact = ContactMessage(**payload.model_dump())

    try:
        db.add(contact)
        db.commit()
        db.refresh(contact)

        return {
            "id": contact.id,
            "status": "success",
        }

    except SQLAlchemyError:
        db.rollback()
        logger.exception("Database error while saving contact message.")

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Contact service temporarily unavailable.",
        )

    except Exception:
        db.rollback()
        logger.exception("Unexpected error while saving contact message.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not save contact message.",
        )


app.include_router(assistant_router)
app.include_router(github_router)
