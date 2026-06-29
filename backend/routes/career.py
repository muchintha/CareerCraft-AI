# LEGACY FILE - not used by backend/app.py
# Active recommendation route is defined in backend/routes/recommendation.py
from flask import Blueprint, request, jsonify
from services.career_service import recommend_careers

career_bp = Blueprint('career', __name__)


@career_bp.route('/recommend', methods=['POST'])
def recommend():
    json_data = request.get_json() or {}
    skills = json_data.get('skills')
    if not skills or not isinstance(skills, list):
        return jsonify({'error': 'skills must be a list'}), 400

    recommendations = recommend_careers(skills)
    return jsonify({'recommendations': recommendations}), 200
