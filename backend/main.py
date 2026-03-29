from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import Dict, Any, Optional
import os
import shutil
import uuid

from parser import extract_text
from extractor import extract_structured_data
from ai_service import improve_text
from generator import generate_resume

app = FastAPI(title="AI Resume Enhancer MVP")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("temp", exist_ok=True)
os.makedirs("output", exist_ok=True)

class EnhanceRequest(BaseModel):
    structured_data: Dict[str, Any]

class GenerateRequest(BaseModel):
    improved_text: Dict[str, Any]
    format: Optional[str] = "pdf"
    template_style: Optional[str] = "classic"

class CoverLetterRequest(BaseModel):
    structured_data: Dict[str, Any]

@app.post("/cover_letter")
async def generate_cover_letter_endpoint(request: CoverLetterRequest):
    try:
        from ai_service import generate_cover_letter_text
        text = generate_cover_letter_text(request.structured_data)
        return {"cover_letter": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    if not file:
        raise HTTPException(status_code=400, detail="File not uploaded.")
        
    if not (file.filename.endswith(".pdf") or file.filename.endswith(".docx")):
        raise HTTPException(status_code=400, detail="Invalid format. Only PDF and DOCX files are supported.")
        
    file.file.seek(0, 2)
    file_size = file.file.tell()
    file.file.seek(0)
    
    MAX_FILE_SIZE = 5 * 1024 * 1024
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large. Maximum allowed size is 5MB.")
    
    file_path = f"temp/{uuid.uuid4()}_{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    try:
        extracted_text = extract_text(file_path)
        structured_data = extract_structured_data(extracted_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse and extract: {str(e)}")
    finally:
        if os.path.exists(file_path):
            os.remove(file_path)
            
    return {"extracted_text": extracted_text, "structured_data": structured_data}

@app.post("/enhance")
async def enhance_resume(request: EnhanceRequest):
    try:
        result = improve_text(request.structured_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate")
async def generate_resume_endpoint(request: GenerateRequest):
    request_id = str(uuid.uuid4())
    format_type = request.format.lower()
    style_type = request.template_style.lower()
    
    if format_type not in ["pdf", "docx"]:
        raise HTTPException(status_code=400, detail="Unsupported format. Must be pdf or docx.")
        
    file_path = f"output/resume_{request_id}.{format_type}"
    
    try:
        generate_resume(request.improved_text, file_path, format_type, style_type)
        
        media_type = "application/pdf" if format_type == "pdf" else "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        return FileResponse(
            file_path, 
            media_type=media_type, 
            filename=f"Enhanced_Resume.{format_type}"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
