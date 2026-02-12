from fastapi import FastAPI

from app.core.config import get_settings
from app.db.session import engine
from app.models.base import Base

# IMPORTANT: charger tes modèles pour que SQLAlchemy connaisse tout
import app.db.models  # noqa: F401

from app.api.v1.auth import router as auth_router

settings = get_settings()

# Crée les tables (dev). Plus tard -> Alembic.
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version="0.1.0",
)

# Routers
app.include_router(auth_router, prefix="/api/v1")

# Healthcheck
@app.get("/health")
def health():
    return {"status": "ok", "env": settings.ENV}

# Endpoint temporaire pour brancher le frontend v0
@app.get("/api/patients")
def list_patients():
    return [
        {
            "id": "p1",
            "firstName": "Jean",
            "lastName": "Dupont",
            "email": "jean.dupont@email.com",
            "phone": "+33 6 12 34 56 78",
            "dateOfBirth": "1985-03-15",
            "status": "active",
            "lastVisit": "2024-01-15",
            "nextAppointment": "2024-02-01",
            "practitioner": "Dr. Chen",
            "tags": ["Chronic Pain", "Follow-up"],
        },
        {
            "id": "p2",
            "firstName": "Marie",
            "lastName": "Lambert",
            "email": "marie.lambert@email.com",
            "phone": "+33 6 98 76 54 32",
            "dateOfBirth": "1992-07-22",
            "status": "active",
            "lastVisit": "2024-01-20",
            "nextAppointment": "2024-01-25",
            "practitioner": "Dr. Chen",
            "tags": ["New Patient"],
        },
    ]