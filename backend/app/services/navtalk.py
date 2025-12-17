import requests
from app.core.config import settings
import json

class NavtalkService:
    BASE_URL = "https://api.navtalk.ai/v1"

    def __init__(self):
        self.api_key = settings.NAVTALK_API_KEY
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

    def create_avatar(self, user_id: str, video_url: str = None, avatar_type: str = "custom"):
        """
        Creates a digital avatar for the user.
        avatar_type can be: 'custom' (from video), 'preset' (stock avatars)
        """
        payload = {
            "name": f"user_avatar_{user_id}",
            "type": avatar_type,
            "training_video_url": video_url,
            "voice_settings": {
                "language": "en-US",
                "speed": 1.0,
                "pitch": 1.0
            },
            "webhook_url": f"https://yourapp.com/webhook/avatar-ready",
            "metadata": {
                "user_id": user_id,
                "purpose": "english_learning"
            }
        }
        
        # Real API call (uncomment when ready)
        # response = requests.post(
        #     f"{self.BASE_URL}/avatars", 
        #     json=payload, 
        #     headers=self.headers
        # )
        # return response.json()
        
        # Mock response for development
        return {
            "avatar_id": f"nav_avatar_{user_id}",
            "status": "processing",
            "estimated_completion": "2-5 minutes"
        }

    def get_avatar_status(self, avatar_id: str):
        """
        Check the status of avatar creation.
        """
        # response = requests.get(
        #     f"{self.BASE_URL}/avatars/{avatar_id}", 
        #     headers=self.headers
        # )
        # return response.json()
        
        return {
            "avatar_id": avatar_id,
            "status": "ready",
            "preview_url": f"https://navtalk.ai/preview/{avatar_id}"
        }

    def create_session(self, avatar_id: str, conversation_context: str = None):
        """
        Creates a real-time video session with the avatar.
        Returns Daily.co room URL for WebRTC connection.
        """
        default_context = """
            You are the user's AI English learning companion.
            - Speak clearly and at an appropriate pace
            - Correct pronunciation mistakes gently and encouragingly
            - Start with simple English and progressively increase difficulty
            - Provide cultural context when relevant
            - Be encouraging, patient, and supportive
            - Focus on practical, conversational English
        """
        
        payload = {
            "avatar_id": avatar_id,
            "session_name": f"learning_session_{avatar_id}",
            "conversation_context": conversation_context or default_context,
            "greeting_message": "Hi! I'm your English learning companion. Let's practice together! How are you feeling today?",
            "settings": {
                "max_duration_seconds": 3600,
                "enable_recording": True,
                "enable_transcription": True,
                "language": "en-US",
                "response_mode": "conversational",
                "interruption_handling": True
            }
        }
        
        # Real API call (uncomment when ready)
        # response = requests.post(
        #     f"{self.BASE_URL}/sessions", 
        #     json=payload, 
        #     headers=self.headers
        # )
        # return response.json()
        
        # Mock response for development
        return {
            "session_id": f"nav_session_{avatar_id}",
            "room_url": f"https://navtalk.daily.co/room_{avatar_id}",
            "token": "mock_daily_token_xyz",
            "status": "active"
        }

    def end_session(self, session_id: str):
        """
        Ends an active session.
        """
        # response = requests.post(
        #     f"{self.BASE_URL}/sessions/{session_id}/end", 
        #     headers=self.headers
        # )
        # return response.json()
        
        return {
            "session_id": session_id,
            "status": "ended",
            "duration_seconds": 1800,
            "recording_url": f"https://navtalk.ai/recordings/{session_id}"
        }

    def send_message(self, session_id: str, message: str, context: dict = None):
        """
        Sends a text message to the avatar during a session.
        Useful for injecting information from NotebookLM.
        """
        payload = {
            "message": message,
            "context": context,
            "speak_immediately": True
        }
        
        # response = requests.post(
        #     f"{self.BASE_URL}/sessions/{session_id}/message", 
        #     json=payload, 
        #     headers=self.headers
        # )
        # return response.json()
        
        return {
            "status": "delivered",
            "message_id": f"msg_{session_id}"
        }

    def get_session_transcript(self, session_id: str):
        """
        Gets the full transcript of a session.
        """
        # response = requests.get(
        #     f"{self.BASE_URL}/sessions/{session_id}/transcript", 
        #     headers=self.headers
        # )
        # return response.json()
        
        return {
            "session_id": session_id,
            "transcript": [
                {"role": "avatar", "text": "Hi! How are you today?", "timestamp": 0},
                {"role": "user", "text": "I'm good, thanks!", "timestamp": 3}
            ]
        }

    def list_preset_avatars(self):
        """
        Lists available preset avatars for users who don't want to create custom ones.
        """
        # response = requests.get(
        #     f"{self.BASE_URL}/avatars/presets", 
        #     headers=self.headers
        # )
        # return response.json()
        
        return {
            "presets": [
                {"id": "preset_teacher_female", "name": "Sarah - English Teacher", "gender": "female"},
                {"id": "preset_teacher_male", "name": "David - English Teacher", "gender": "male"},
                {"id": "preset_casual_female", "name": "Emma - Casual Tutor", "gender": "female"},
                {"id": "preset_casual_male", "name": "James - Casual Tutor", "gender": "male"}
            ]
        }


navtalk_service = NavtalkService()
