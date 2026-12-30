from app.db.base import Base
from app.db.session import engine
from app.models.contact import ContactMessage


def create_tables():
    Base.metadata.create_all(bind=engine)