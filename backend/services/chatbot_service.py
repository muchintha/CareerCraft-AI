import requests

try:
    from backend.config import OLLAMA_API_URL, OLLAMA_MODEL
except ImportError:  # pragma: no cover - supports running the file directly from the backend folder
    from config import OLLAMA_API_URL, OLLAMA_MODEL


def generate_chat_response(prompt: str) -> str:
    payload = {
        'model': OLLAMA_MODEL,
        'messages': [
            {'role': 'user', 'content': prompt}
        ]
    }

    response = requests.post(OLLAMA_API_URL, json=payload, timeout=30)
    response.raise_for_status()
    data = response.json()
    return data['choices'][0]['message']['content']
