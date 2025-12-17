from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    PROJECT_NAME: str = "SuolingoNote AI"
    API_V1_STR: str = "/api/v1"
    
    # Database - SQLite varsayılan (geliştirme için)
    DATABASE_URL: str = "sqlite:///./suolingonote.db"
    
    # AI Keys
    NAVTALK_API_KEY: Optional[str] = None
    NOTEBOOKLM_API_KEY: Optional[str] = None
    OPENAI_API_KEY: Optional[str] = None
    ELEVENLABS_API_KEY: Optional[str] = None
    
    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
