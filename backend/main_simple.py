from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
import uuid
from typing import Dict, List, Optional
import json

from parser import parse_cgats
from smoothing import smooth_curves
from writer import write_cgats


class SmoothRequest(BaseModel):
    session_id: str
    smoothness: float = 1.0

app = FastAPI(title="CGATS Curve Smoother API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Storage for processed files
processed_files = {}
upload_dir = "uploads"
output_dir = "processed_files"

os.makedirs(upload_dir, exist_ok=True)
os.makedirs(output_dir, exist_ok=True)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "CGATS Curve Smoother API is running"}

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """Upload and parse CGATS file"""
    if not file.filename.endswith(('.txt', '.cgats')):
        raise HTTPException(status_code=400, detail="File must be .txt or .cgats format")
    
    # Generate unique ID for this session
    session_id = str(uuid.uuid4())
    
    # Save uploaded file
    file_path = os.path.join(upload_dir, f"{session_id}_{file.filename}")
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    try:
        # Parse CGATS file
        cgats_data = parse_cgats(file_path)
        
        # Store session data
        processed_files[session_id] = {
            "original_data": cgats_data,
            "smoothed_data": None,
            "filename": file.filename,
            "file_path": file_path
        }
        
        return {
            "session_id": session_id,
            "data": cgats_data,
            "message": "File uploaded and parsed successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error parsing CGATS file: {str(e)}")

@app.post("/smooth")
async def smooth_data(request: SmoothRequest):
    """Apply smoothing to uploaded data"""
    session_id = request.session_id
    smoothness = request.smoothness
    
    if session_id not in processed_files:
        raise HTTPException(status_code=404, detail="Session not found")
    
    try:
        original_data = processed_files[session_id]["original_data"]
        
        # Apply smoothing
        smoothed_data = smooth_curves(original_data, smoothness)
        
        # Store smoothed data
        processed_files[session_id]["smoothed_data"] = smoothed_data
        processed_files[session_id]["smoothness"] = smoothness
        
        # Generate output filename
        original_filename = processed_files[session_id]["filename"]
        base_name = os.path.splitext(original_filename)[0]
        output_filename = f"{base_name}_smoothed.txt"
        output_path = os.path.join(output_dir, f"{session_id}_{output_filename}")
        
        # Write smoothed CGATS file
        write_cgats(smoothed_data, output_path)
        processed_files[session_id]["output_path"] = output_path
        processed_files[session_id]["output_filename"] = output_filename
        
        return {
            "smoothed_data": smoothed_data,
            "smoothness": smoothness,
            "output_filename": output_filename,
            "message": "Smoothing applied successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error applying smoothing: {str(e)}")

@app.get("/download/{session_id}")
async def download_file(session_id: str):
    """Download processed CGATS file"""
    if session_id not in processed_files:
        raise HTTPException(status_code=404, detail="Session not found")
    
    output_path = processed_files[session_id].get("output_path")
    if not output_path or not os.path.exists(output_path):
        raise HTTPException(status_code=404, detail="Processed file not found")
    
    output_filename = processed_files[session_id]["output_filename"]
    return FileResponse(
        output_path,
        media_type='text/plain',
        filename=output_filename
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)