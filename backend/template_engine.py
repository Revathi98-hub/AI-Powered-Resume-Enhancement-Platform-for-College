from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from docx import Document
from docx.shared import Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

class TemplateEngine:
    @staticmethod
    def render_pdf(content: dict, output_path: str, style_name: str = "classic"):
        doc = SimpleDocTemplate(output_path, pagesize=letter)
        styles = getSampleStyleSheet()
        
        # Determine strict style bindings based on template selection
        if style_name == "modern":
            font_title = 'Helvetica-Bold'
            font_body = 'Helvetica'
            header_align = TA_LEFT
            section_color = '#2563eb' # Blue modern
        else:
            font_title = 'Times-Bold'
            font_body = 'Times-Roman'
            header_align = TA_CENTER
            section_color = '#000000' # Black classic
            
        name_style = ParagraphStyle(name='Name', parent=styles['Heading1'], fontName=font_title, fontSize=24, alignment=header_align)
        contact_style = ParagraphStyle(name='Contact', parent=styles['Normal'], fontName=font_body, fontSize=11, alignment=header_align, spaceAfter=20)
        section_style = ParagraphStyle(name='Section', parent=styles['Heading2'], fontName=font_title, fontSize=14, spaceBefore=15, spaceAfter=8, textColor=section_color)
        body_style = ParagraphStyle(name='Body', parent=styles['Normal'], fontName=font_body, fontSize=11, leading=14)
        item_title_style = ParagraphStyle(name='ItemTitle', parent=styles['Normal'], fontName=font_title, fontSize=12, spaceBefore=6)
        
        story = []
        
        # Header
        p_info = content.get("Personal Information", {})
        if p_info.get("Name"):
            story.append(Paragraph(p_info.get("Name", "Name"), name_style))
        contact_parts = []
        if p_info.get("Phone"): contact_parts.append(p_info.get("Phone"))
        if p_info.get("Email"): contact_parts.append(p_info.get("Email"))
        contact_parts.extend(p_info.get("Links", []))
        if contact_parts:
            story.append(Paragraph(" | ".join(contact_parts), contact_style))
            
        # Summary
        if content.get("Professional Summary"):
            story.append(Paragraph("PROFESSIONAL SUMMARY", section_style))
            story.append(Paragraph(content.get("Professional Summary", ""), body_style))
            
        # Education
        if content.get("Education"):
            story.append(Paragraph("EDUCATION", section_style))
            for edu in content.get("Education", []):
                title = f"{edu.get('Degree', '')} &nbsp;&bull;&nbsp; {edu.get('Institution', '')}"
                story.append(Paragraph(title, item_title_style))
                story.append(Paragraph(f"{edu.get('Date', '')} | {edu.get('Details', '')}", body_style))
            
        # Experience
        if content.get("Experience"):
            story.append(Paragraph("EXPERIENCE", section_style))
            for exp in content.get("Experience", []):
                title = f"{exp.get('Title', '')} &nbsp;&bull;&nbsp; {exp.get('Company', '')} &nbsp; ({exp.get('Date', '')})"
                story.append(Paragraph(title, item_title_style))
                for desc in exp.get("Description", []):
                    story.append(Paragraph(f"• {desc}", body_style))
            
        # Projects
        if content.get("Projects"):
            story.append(Paragraph("PROJECTS", section_style))
            for proj in content.get("Projects", []):
                story.append(Paragraph(proj.get("Name", ""), item_title_style))
                for desc in proj.get("Description", []):
                    story.append(Paragraph(f"• {desc}", body_style))
            
        # Skills
        if content.get("Skills"):
            story.append(Paragraph("SKILLS", section_style))
            skills_text = ", ".join(content.get("Skills", []))
            story.append(Paragraph(skills_text, body_style))
            
        # Other sections
        for sec in ["Certifications", "Achievements", "Extra-curricular activities"]:
            if content.get(sec):
                story.append(Paragraph(sec.upper(), section_style))
                for item in content.get(sec, []):
                    story.append(Paragraph(f"• {item}", body_style))

        doc.build(story)

    @staticmethod
    def render_docx(content: dict, output_path: str):
        doc = Document()
        sections = doc.sections
        for section in sections:
            section.top_margin = Inches(0.5)
            section.bottom_margin = Inches(0.5)
            section.left_margin = Inches(0.5)
            section.right_margin = Inches(0.5)

        def add_heading(text, level, center=False):
            h = doc.add_heading(text, level=level)
            if center: h.alignment = WD_ALIGN_PARAGRAPH.CENTER
            return h

        p_info = content.get("Personal Information", {})
        if p_info.get("Name"):
            add_heading(p_info.get("Name", "Name"), 0, center=True)
            
        contact_parts = []
        if p_info.get("Phone"): contact_parts.append(p_info.get("Phone"))
        if p_info.get("Email"): contact_parts.append(p_info.get("Email"))
        contact_parts.extend(p_info.get("Links", []))
        if contact_parts:
            p = doc.add_paragraph(" | ".join(contact_parts))
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER

        if content.get("Professional Summary"):
            add_heading("PROFESSIONAL SUMMARY", 1)
            doc.add_paragraph(content.get("Professional Summary", ""))
            
        if content.get("Education"):
            add_heading("EDUCATION", 1)
            for edu in content.get("Education", []):
                p = doc.add_paragraph()
                p.add_run(f"{edu.get('Degree', '')} • {edu.get('Institution', '')}").bold = True
                doc.add_paragraph(f"{edu.get('Date', '')} | {edu.get('Details', '')}")
                
        if content.get("Experience"):
            add_heading("EXPERIENCE", 1)
            for exp in content.get("Experience", []):
                p = doc.add_paragraph()
                p.add_run(f"{exp.get('Title', '')} • {exp.get('Company', '')}  ({exp.get('Date', '')})").bold = True
                for desc in exp.get("Description", []):
                    doc.add_paragraph(desc, style='List Bullet')
                    
        if content.get("Projects"):
            add_heading("PROJECTS", 1)
            for proj in content.get("Projects", []):
                p = doc.add_paragraph()
                p.add_run(proj.get("Name", "")).bold = True
                for desc in proj.get("Description", []):
                    doc.add_paragraph(desc, style='List Bullet')
                    
        if content.get("Skills"):
            add_heading("SKILLS", 1)
            doc.add_paragraph(", ".join(content.get("Skills", [])))
            
        for sec in ["Certifications", "Achievements", "Extra-curricular activities"]:
            if content.get(sec):
                add_heading(sec.upper(), 1)
                for item in content.get(sec, []):
                    doc.add_paragraph(item, style='List Bullet')

        doc.save(output_path)
