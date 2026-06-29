from flask import Blueprint, jsonify, request
from services.career_recommender import recommend_careers

recommendation_bp = Blueprint('recommendation', __name__)


@recommendation_bp.route('/recommendation', methods=['POST'])
def recommend():
    payload = request.get_json() or {}
    skills = payload.get('skills')
    if not isinstance(skills, list):
        return jsonify({'error': 'skills must be an array of skill strings'}), 400

    recommendations = recommend_careers(skills)
    return jsonify({'recommendations': recommendations}), 200
