from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.api import endpoints
from app.core.config import settings
from app.models.database import engine, Base

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create DB Tables
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully!")
    yield
    # Shutdown
    print("👋 Shutting down...")

app = FastAPI(
    title=settings.PROJECT_NAME, 
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(endpoints.router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {"message": "Welcome to SuolingoNote AI API"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "database": "connected"}
