from google import genai

try:
    from backend.career_chatbot import NON_CAREER_REPLY, chat as career_chat, filter_input, is_career_related, load_api_key
except ImportError:  # pragma: no cover - supports running the file directly from the backend folder
    from career_chatbot import NON_CAREER_REPLY, chat as career_chat, filter_input, is_career_related, load_api_key

_client = None


def _get_client() -> genai.Client:
    global _client
    if _client is None:
        _client = genai.Client(api_key=load_api_key())
    return _client


def chat_with_ai(message: str) -> str:
    cleaned_message = filter_input(message)
    if not cleaned_message:
        return 'Please enter a question.'

    if not is_career_related(cleaned_message):
        return NON_CAREER_REPLY

    response, _ = career_chat(_get_client(), cleaned_message, [])
    if response is None:
        return 'Goodbye.'

    return response
