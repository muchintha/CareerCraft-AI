import os
from pathlib import Path

from dotenv import load_dotenv

# SECURITY: keep secrets in local environment files and never commit them.
BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent

for env_path in (BASE_DIR / ".env", ROOT_DIR / ".env"):
    if env_path.exists():
        load_dotenv(env_path, override=False)

UPLOAD_FOLDER = BASE_DIR / "uploads"
DATA_DIR = BASE_DIR / "data"
ALLOWED_EXTENSIONS = {"pdf"}

CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
OLLAMA_API_BASE_URL = os.getenv("OLLAMA_API_BASE_URL", "http://localhost:11434")
OLLAMA_API_URL = os.getenv("OLLAMA_API_URL") or f"{OLLAMA_API_BASE_URL}/v1/chat/completions"
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
MAX_CONTENT_LENGTH = int(os.getenv("MAX_CONTENT_LENGTH", str(8 * 1024 * 1024)))
FLASK_DEBUG = os.getenv("FLASK_DEBUG", "False").lower() in {"1", "true", "yes", "on"}


def get_required_env(name: str) -> str:
    """Return a required environment variable or raise a clear error."""
    value = os.getenv(name)
    if not value:
        raise RuntimeError(
            f"Missing required environment variable '{name}'. Add it to your .env file and never commit secrets."
        )
    return value
