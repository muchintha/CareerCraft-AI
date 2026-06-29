import os
from pathlib import Path
import pdfplumber
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename
from config import UPLOAD_FOLDER


def save_resume(file: FileStorage) -> tuple[str, str]:
    filename = secure_filename(file.filename)
    if not filename.lower().endswith('.pdf'):
        raise ValueError('Only PDF resumes are allowed.')

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    filepath = Path(UPLOAD_FOLDER) / filename
    file.save(filepath)
    return str(filepath), filename


def extract_text_from_resume(file_path: str) -> str:
    if not os.path.exists(file_path):
        raise ValueError('Resume file not found.')

    extension = Path(file_path).suffix.lower()
    if extension != '.pdf':
        raise ValueError('Only PDF resumes are supported for extraction.')

    text_chunks = []
    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                text = page.extract_text() or ''
                text_chunks.append(text)
    except Exception as error:
        raise ValueError(f'Error reading PDF: {error}')

    full_text = '\n'.join(text_chunks).strip()
    if not full_text:
        full_text = 'Unable to extract text automatically from the PDF. It may be scanned or contain images.'

    return full_text
