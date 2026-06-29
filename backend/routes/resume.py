# LEGACY FILE - not used by backend/app.py
# Active resume upload/extract route is defined in backend/routes/upload.py
import os
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from services.resume_service import extract_text_from_resume, extract_skills_from_text

resume_bp = Blueprint('resume', __name__)

UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'uploads')
ALLOWED_EXTENSIONS = {'pdf', 'docx', 'txt'}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def allowed_file(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@resume_bp.route('/upload', methods=['POST'])
def upload_resume():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in request'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(file_path)
        return jsonify({'message': 'Upload successful', 'filename': filename}), 200

    return jsonify({'error': 'Invalid file type'}), 400


@resume_bp.route('/extract', methods=['POST'])
def extract_resume_text():
    json_data = request.get_json() or {}
    filename = json_data.get('filename')
    if not filename:
        return jsonify({'error': 'filename is required'}), 400

    file_path = os.path.join(UPLOAD_FOLDER, secure_filename(filename))
    if not os.path.exists(file_path):
        return jsonify({'error': 'File not found'}), 404

    text = extract_text_from_resume(file_path)
    return jsonify({'text': text}), 200


@resume_bp.route('/skills', methods=['POST'])
def extract_resume_skills():
    json_data = request.get_json() or {}
    text = json_data.get('text')
    if not text:
        return jsonify({'error': 'text is required'}), 400

    skills = extract_skills_from_text(text)
    return jsonify({'skills': skills}), 200
