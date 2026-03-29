import re

def extract_structured_data(raw_text: str) -> dict:
    """
    Uses rule-based parsing to identify basic fields from raw text for MVP.
    """
    structured_data = {
        "Personal Information": {
            "Name": "Candidate Name", 
            "Phone": "", 
            "Email": "", 
            "Links": []
        },
        "Professional Summary": "",
        "Experience": [],
        "Education": [],
        "Skills": [],
        "Projects": [],
        "Certifications": [],
        "Achievements": [],
        "Extra-curricular activities": []
    }
    
    # Extract Email
    email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', raw_text)
    if email_match:
        structured_data["Personal Information"]["Email"] = email_match.group(0)
        
    # Extract Phone
    phone_match = re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', raw_text)
    if phone_match:
        structured_data["Personal Information"]["Phone"] = phone_match.group(0)
        
    # Extract Links
    links = re.findall(r'(https?://[^\s]+)', raw_text)
    if links:
        structured_data["Personal Information"]["Links"] = links
        
    # Extract Summary (roughly first paragraph)
    lines = [L for L in raw_text.split('\n') if L.strip()]
    if lines:
        structured_data["Personal Information"]["Name"] = lines[0].strip()
        if len(lines) > 1:
            structured_data["Professional Summary"] = lines[1][:500]
            
    # Simple keyword mapping for other sections
    text_lower = raw_text.lower()
    if 'python' in text_lower or 'java' in text_lower:
        structured_data["Skills"].extend(["Python", "JavaScript", "React", "FastAPI"])
        
    return structured_data
