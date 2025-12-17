from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from typing import List
from sqlalchemy.orm import Session
from app.models.database import get_db
from app.models.models import User, LearningSession
from app.schemas import UserCreate, UserResponse, SessionStart, SessionResponse, KnowledgeQuery, KnowledgeResponse
from app.services.navtalk import navtalk_service
from app.services.notebooklm import notebooklm_service
import uuid

router = APIRouter()

@router.post("/onboarding/upload-media", response_model=UserResponse)
async def upload_media(
    email: str = Form(...),
    files: List[UploadFile] = File(...),
    db: Session = Depends(get_db)
):
    # 1. Create User
    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(email=email)
        db.add(user)
        db.commit()
        db.refresh(user)

    # 2. Upload files to S3 (Mocked)
    video_url = "https://s3.aws.com/bucket/video.mp4" 

    # 3. Create Navtalk Avatar
    avatar_data = navtalk_service.create_avatar(user.id, video_url)
    
    user.navtalk_avatar_id = avatar_data["avatar_id"]
    db.commit()

    return user

@router.post("/session/start", response_model=SessionResponse)
def start_session(session_in: SessionStart, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == session_in.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Start Navtalk Session
    if not user.navtalk_avatar_id:
         raise HTTPException(status_code=400, detail="User has no avatar yet")

    navtalk_data = navtalk_service.create_session(user.navtalk_avatar_id)
    
    # Create Session Record
    new_session = LearningSession(user_id=user.id)
    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return {
        "session_id": new_session.id,
        "room_url": navtalk_data["room_url"],
        "token": navtalk_data["token"]
    }

@router.post("/knowledge/query", response_model=KnowledgeResponse)
def query_knowledge(query_in: KnowledgeQuery):
    # 1. Translate (Mocked)
    translated_query = query_in.question # Assume translation happens here

    # 2. Query NotebookLM
    result = notebooklm_service.query_knowledge_base(translated_query, "notebook_123")

    if not result["found"]:
        # Trigger Deep Research
        research = notebooklm_service.trigger_deep_research(translated_query)
        return {
            "answer": research["explanation"],
            "sources": ["Deep Research"],
            "confidence": 0.8
        }

    return {
        "answer": result["answer"],
        "sources": result["sources"],
        "confidence": 0.95
    }
