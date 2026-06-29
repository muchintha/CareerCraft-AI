import os
from flask import Blueprint, jsonify, request
from werkzeug.utils import secure_filename
from services.resume_parser import extract_text_from_resume, save_resume
from services.utils import allowed_file
from config import UPLOAD_FOLDER

upload_bp = Blueprint('upload', __name__)


@upload_bp.route('/upload', methods=['POST'])
def upload_resume():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in request'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': 'Invalid file type. Only PDF resumes are accepted.'}), 400

    try:
        file_path, filename = save_resume(file)
        return jsonify({'message': 'Upload successful', 'filename': filename}), 200
    except ValueError as error:
        return jsonify({'error': str(error)}), 400
    except Exception as error:
        return jsonify({'error': 'Unable to save file', 'details': str(error)}), 500
