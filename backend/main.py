from fastapi import FastAPI, UploadFile, File, BackgroundTasks, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import uuid
import shutil
from fastapi.staticfiles import StaticFiles
from video_processor import process_video
from ai_engine import ask_question

app = FastAPI(title="VisionRAG API")

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, change this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "./uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Mount the uploads directory to serve video files
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

class ChatRequest(BaseModel):
    video_id: str
    query: str

# Dictionary to keep track of video processing status
processing_status = {}

@app.get("/")
def read_root():
    return {"message": "Welcome to VisionRAG API"}

@app.post("/upload")
async def upload_video(background_tasks: BackgroundTasks, file: UploadFile = File(...), extraction_mode: str = Form("dynamic")):
    if not file.filename.lower().endswith(('.mp4', '.avi', '.mov', '.mkv')):
        raise HTTPException(status_code=400, detail="Invalid video format.")
        
    video_id = str(uuid.uuid4())
    file_path = os.path.join(UPLOAD_DIR, f"{video_id}_{file.filename}")
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Set status
    processing_status[video_id] = {"status": "processing", "message": "Video is being processed..."}
    
    # Process video in background
    background_tasks.add_task(background_task_process_video, video_id, file_path, extraction_mode)
    
    return {"video_id": video_id, "status": "processing", "progress": 0}

def background_task_process_video(video_id: str, file_path: str, extraction_mode: str):
    def update_progress(percent: int, est_time: int = None):
        processing_status[video_id]["progress"] = percent
        if est_time is not None:
            processing_status[video_id]["estimated_time_remaining"] = est_time

    success = process_video(video_id, file_path, progress_callback=update_progress, extraction_mode=extraction_mode)
    
    if success:
        processing_status[video_id] = {"status": "completed", "message": "Video processing finished successfully.", "progress": 100}
    else:
        processing_status[video_id] = {"status": "error", "message": "Failed to process video.", "progress": 0}

@app.get("/status/{video_id}")
def get_status(video_id: str):
    if video_id not in processing_status:
        raise HTTPException(status_code=404, detail="Video ID not found.")
    return processing_status[video_id]

@app.post("/chat")
def chat_with_video(request: ChatRequest):
    if request.video_id in processing_status:
        if processing_status[request.video_id]['status'] != "completed":
            raise HTTPException(status_code=400, detail="Video is not fully processed yet.")
            
    # Allow querying even if not in processing_status (e.g. after server restart)
        
    answer = ask_question(request.query, request.video_id)
    return {"answer": answer}

@app.get("/transcript/{video_id}")
def get_transcript(video_id: str):
    # Try to fetch transcript even if not in processing_status
    # (after server restart, processing_status is empty)
        
    from ai_engine import get_full_transcript
    transcript = get_full_transcript(video_id)
    return {"transcript": transcript}

@app.get("/models")
def get_models():
    try:
        import ollama
        models = ollama.list()
        # ollama.list() returns an object with 'models' attribute or a dictionary depending on version
        model_list = models.models if hasattr(models, 'models') else models.get('models', [])
        
        installed = [m.model.split(':')[0] if hasattr(m, 'model') else m.get('name', '').split(':')[0] for m in model_list]
        return {
            "llava": "llava" in installed,
            "llama3.1": "llama3.1" in installed
        }
    except Exception as e:
        print(f"Error fetching models: {e}")
        return {"llava": False, "llama3.1": False}

@app.get("/settings")
def get_settings():
    from ai_engine import get_ai_settings
    return get_ai_settings()

@app.post("/settings")
def update_settings(settings: dict):
    from ai_engine import update_ai_settings
    update_ai_settings(settings)
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
