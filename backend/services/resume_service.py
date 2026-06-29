import os
from typing import List
import docx2txt
import pytesseract
from pdfminer.high_level import extract_text as extract_pdf_text
from PIL import Image
from utils.spacy_nlp import nlp, SKILL_LIST


def extract_text_from_resume(file_path: str) -> str:
    extension = os.path.splitext(file_path)[1].lower()
    if extension == '.pdf':
        return extract_pdf_text(file_path)
    if extension == '.docx':
        return docx2txt.process(file_path)
    if extension == '.txt':
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            return f.read()

    return ''


def extract_skills_from_text(text: str) -> List[str]:
    doc = nlp(text)
    tokens = {token.text.lower() for token in doc}
    skills = [skill for skill in SKILL_LIST if skill.lower() in tokens]
    return skills
