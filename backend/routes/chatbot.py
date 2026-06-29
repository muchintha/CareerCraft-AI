# LEGACY FILE - not used by backend/app.py
# Active chatbot route is defined in backend/routes/chat.py
from flask import Blueprint, request, jsonify
from services.chatbot_service import generate_chat_response

chatbot_bp = Blueprint('chatbot', __name__)


@chatbot_bp.route('/message', methods=['POST'])
def message():
    json_data = request.get_json() or {}
    prompt = json_data.get('prompt')
    if not prompt:
        return jsonify({'error': 'prompt is required'}), 400

    response = generate_chat_response(prompt)
    return jsonify({'response': response}), 200
