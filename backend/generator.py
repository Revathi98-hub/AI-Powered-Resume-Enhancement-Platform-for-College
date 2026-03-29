from template_engine import TemplateEngine

def generate_resume(content: dict, output_path: str, format_type: str = "pdf", template_style: str = "classic"):
    if format_type == "pdf":
        TemplateEngine.render_pdf(content, output_path, style_name=template_style)
    elif format_type == "docx":
        TemplateEngine.render_docx(content, output_path)
    else:
        raise ValueError("Unsupported format.")
