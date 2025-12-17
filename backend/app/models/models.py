from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, JSON, Text
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from app.models.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True)
    navtalk_avatar_id = Column(String, nullable=True)
    notebooklm_id = Column(String, nullable=True)
    learning_level = Column(String, default="A1") # A1, A2, B1, B2, C1, C2
    created_at = Column(DateTime, default=datetime.utcnow)

    sessions = relationship("LearningSession", back_populates="user")

class LearningSession(Base):
    __tablename__ = "learning_sessions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"))
    started_at = Column(DateTime, default=datetime.utcnow)
    ended_at = Column(DateTime, nullable=True)
    total_interactions = Column(Integer, default=0)
    topics_covered = Column(JSON, default=[])

    user = relationship("User", back_populates="sessions")
    interactions = relationship("Interaction", back_populates="session")

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(String, ForeignKey("learning_sessions.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    user_input_tr = Column(Text)
    user_input_en = Column(Text)
    ai_response = Column(Text)
    intent = Column(String)
    notebooklm_used = Column(Boolean, default=False)
    deep_research_triggered = Column(Boolean, default=False)
    audio_url = Column(String, nullable=True)

    session = relationship("LearningSession", back_populates="interactions")

class KnowledgeCache(Base):
    __tablename__ = "knowledge_cache"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    query_hash = Column(String, index=True)
    query_text = Column(Text)
    response = Column(JSON)
    source = Column(String) # 'notebooklm' or 'deep_research'
    created_at = Column(DateTime, default=datetime.utcnow)
    access_count = Column(Integer, default=0)
