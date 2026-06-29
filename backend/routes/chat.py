from flask import Blueprint, jsonify, request
from services.chatbot import chat_with_ai

chat_bp = Blueprint('chat', __name__)


@chat_bp.route('/chat', methods=['POST'])
def chat():
    payload = request.get_json() or {}
    message = payload.get('message')
    if not message:
        return jsonify({'error': 'message is required'}), 400

    try:
        response = chat_with_ai(message)
        return jsonify({'response': response}), 200
    except Exception as error:
        return jsonify({'error': 'Unable to generate response', 'details': str(error)}), 500
