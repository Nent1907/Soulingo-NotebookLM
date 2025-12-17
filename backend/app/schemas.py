from pydantic import BaseModel, ConfigDict
from typing import Optional, List

class UserCreate(BaseModel):
    email: str

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: str
    email: str
    navtalk_avatar_id: Optional[str] = None
    learning_level: str

class SessionStart(BaseModel):
    user_id: str

class SessionResponse(BaseModel):
    session_id: str
    room_url: str
    token: str

class KnowledgeQuery(BaseModel):
    user_id: str
    question: str

class KnowledgeResponse(BaseModel):
    answer: str
    sources: List[str]
    confidence: float

class TranslationRequest(BaseModel):
    text: str
    source_lang: str = "tr"
    target_lang: str = "en"

class TranslationResponse(BaseModel):
    original_text: str
    translated_text: str
    source_lang: str
    target_lang: str
