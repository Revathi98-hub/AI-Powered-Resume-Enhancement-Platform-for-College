const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
    });
    
    if (!response.ok) throw new Error("Upload failed. Make sure the file is valid.");
    return response.json();
};

export const enhanceResume = async (structuredData) => {
    const response = await fetch(`${API_URL}/enhance`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ structured_data: structuredData }),
    });
    
    if (!response.ok) {
        let errStr = "Unknown error";
        try {
            const errData = await response.json();
            errStr = errData.detail || response.statusText;
        } catch (e) {
            errStr = response.statusText;
        }
        throw new Error(`Enhancement failed via AI: ${errStr}`);
    }
    return response.json();
};

export const generateResume = async (improvedText, format="pdf", templateStyle="classic") => {
    const response = await fetch(`${API_URL}/generate`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ improved_text: improvedText, format: format, template_style: templateStyle }),
    });
    
    if (!response.ok) throw new Error(`Generation of ${format.toUpperCase()} failed.`);
    return response.blob();
};

export const generateCoverLetter = async (structuredData) => {
    const response = await fetch(`${API_URL}/cover_letter`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ structured_data: structuredData }),
    });
    
    if (!response.ok) throw new Error("Cover letter generation failed.");
    return response.json();
};
