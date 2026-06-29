import os
from flask import Blueprint, jsonify, request
from werkzeug.utils import secure_filename
from services.resume_parser import extract_text_from_resume
from services.resume_score import score_resume
from services.skill_extractor import extract_skills
from config import UPLOAD_FOLDER

analyze_bp = Blueprint('analyze', __name__)


@analyze_bp.route('/analyze', methods=['POST'])
def analyze():
    payload = request.get_json() or {}
    filename = payload.get('filename')
    text = payload.get('text')
    skills = payload.get('skills')

    if filename:
        secure_name = secure_filename(filename)
        file_path = os.path.join(UPLOAD_FOLDER, secure_name)
        if not os.path.exists(file_path):
            return jsonify({'error': 'Resume file not found'}), 404

        try:
            text = extract_text_from_resume(file_path)
        except ValueError as error:
            return jsonify({'error': str(error)}), 400
        except Exception as error:
            return jsonify({'error': 'Unable to extract text', 'details': str(error)}), 500

    if not text:
        return jsonify({'error': 'text or filename is required'}), 400

    skills_payload = extract_skills(text)
    combined_skills = []
    for category_values in skills_payload.values():
        combined_skills.extend(category_values)

    if not skills:
        skills = combined_skills

    result = score_resume(text, skills)
    return jsonify({
        'text': text,
        'skills': skills_payload,
        'score': result,
    }), 200


@analyze_bp.route('/analyze/text', methods=['POST'])
def analyze_text():
    payload = request.get_json() or {}
    filename = payload.get('filename')
    if not filename:
        return jsonify({'error': 'filename is required'}), 400

    secure_name = secure_filename(filename)
    file_path = os.path.join(UPLOAD_FOLDER, secure_name)
    if not os.path.exists(file_path):
        return jsonify({'error': 'Resume file not found'}), 404

    try:
        text = extract_text_from_resume(file_path)
        return jsonify({'text': text}), 200
    except ValueError as error:
        return jsonify({'error': str(error)}), 400
    except Exception as error:
        return jsonify({'error': 'Unable to extract text', 'details': str(error)}), 500


@analyze_bp.route('/analyze/skills', methods=['POST'])
def analyze_skills():
    payload = request.get_json() or {}
    text = payload.get('text')
    if not text:
        return jsonify({'error': 'text is required'}), 400

    skills = extract_skills(text)
    return jsonify({'skills': skills}), 200


@analyze_bp.route('/analyze/score', methods=['POST'])
def analyze_score():
    payload = request.get_json() or {}
    text = payload.get('text')
    skills = payload.get('skills')

    if not text:
        return jsonify({'error': 'text is required'}), 400

    if not skills:
        skill_payload = extract_skills(text)
        skills = []
        for category_values in skill_payload.values():
            skills.extend(category_values)

    result = score_resume(text, skills)
    return jsonify(result), 200
