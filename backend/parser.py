import pdfplumber
from docx import Document

def extract_text(file_path: str) -> str:
    text = ""
    if file_path.endswith(".pdf"):
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    elif file_path.endswith(".docx"):
        try:
            doc = Document(file_path)
            for para in doc.paragraphs:
                text += para.text + "\n"
        except Exception as e:
            raise Exception(f"Failed to parse DOCX: {str(e)}")
    
    if not text.strip():
        raise ValueError("Could not extract any content from the file.")
        
    return text.strip()
