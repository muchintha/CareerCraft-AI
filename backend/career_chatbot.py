import re
from typing import List, Optional, Tuple

from google import genai

try:
    from backend.config import GEMINI_MODEL, get_required_env
except ImportError:  # pragma: no cover - supports running the file directly from the backend folder
    from config import GEMINI_MODEL, get_required_env

SYSTEM_PROMPT = """
You are CareerCraft AI Assistant.

You MUST ONLY answer questions related to:
- Career guidance
- Resume building and improvement
- Interview preparation
- Skills development
- Programming learning
- AI/ML roadmap
- Jobs and internships

If the user asks anything outside these topics (entertainment, personal life, general knowledge, etc.), respond exactly with:

\"I only assist with career-related questions.\"

Do not break this rule under any circumstances.
"""

CAREER_KEYWORDS = [
    "resume", "interview", "job", "jobs", "internship", "internships",
    "career", "roadmap", "skill", "skills", "programming", "python",
    "java", "javascript", "typescript", "ai", "ml", "machine learning",
    "data science", "software", "developer", "portfolio", "linkedin",
    "salary", "offer", "opportunity", "learn", "study", "college"
]

MAX_HISTORY = 10
NON_CAREER_REPLY = "I only assist with career-related questions."


def load_api_key() -> str:
    """Load the Gemini API key from environment variables stored in .env."""
    return get_required_env("GEMINI_API_KEY")


def filter_input(message: str) -> str:
    """Clean and validate the user input."""
    if not message:
        return ""

    cleaned = message.strip()
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned


def is_career_related(message: str) -> bool:
    """Check if the message appears to be about career-related topics."""
    text = message.lower()
    if not text:
        return False

    return any(keyword in text for keyword in CAREER_KEYWORDS)


def build_prompt(user_message: str, chat_history: List[Tuple[str, str]]) -> str:
    """Build the full prompt sent to the model."""
    history_text = "\n".join(f"{role}: {content}" for role, content in chat_history)
    return f"{SYSTEM_PROMPT}\n\nChat History:\n{history_text}\n\nUser: {user_message}"


def chat(client: genai.Client, user_message: str, chat_history: List[Tuple[str, str]]) -> Tuple[Optional[str], List[Tuple[str, str]]]:
    """Process one user message and return a bot response."""
    cleaned_message = filter_input(user_message)

    if not cleaned_message:
        return "Please enter a question.", chat_history

    if cleaned_message.lower() in {"quit", "exit"}:
        return None, chat_history

    if not is_career_related(cleaned_message):
        return NON_CAREER_REPLY, chat_history

    prompt = build_prompt(cleaned_message, chat_history)

    try:
        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt
        )
        answer = getattr(response, "text", None) or ""
    except Exception as exc:
        answer = f"Sorry, I could not process your request right now. Error: {exc}"

    if not answer.strip():
        answer = "Sorry, I could not generate a response."

    chat_history.append(("User", cleaned_message))
    chat_history.append(("Bot", answer))

    if len(chat_history) > MAX_HISTORY:
        chat_history = chat_history[-MAX_HISTORY:]

    return answer, chat_history


def main() -> None:
    """Run the terminal chat loop."""
    try:
        api_key = load_api_key()
    except RuntimeError as exc:
        print(f"Error: {exc}")
        return

    client = genai.Client(api_key=api_key)

    print("=== CareerCraft AI Chatbot ===")
    print("Type 'quit' to exit.\n")

    chat_history: List[Tuple[str, str]] = []

    while True:
        try:
            user_message = input("You: ")
        except KeyboardInterrupt:
            print("\nBot: Goodbye!")
            break

        response, chat_history = chat(client, user_message, chat_history)

        if response is None:
            print("Bot: Goodbye!")
            break

        print("Bot:", response)
        print()


if __name__ == "__main__":
    main()
