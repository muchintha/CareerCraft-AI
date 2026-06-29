# CareerCraft AI Backend

This Flask backend provides resume upload, resume analysis, career recommendations, and an AI chatbot interface.

## Setup

1. Create a virtual environment:

   ```bash
   python -m venv .venv
   .venv\\Scripts\\activate  # Windows
   # or
   source .venv/bin/activate   # macOS/Linux
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Run the Flask app:

   ```bash
   python app.py
   ```

## Active Endpoints

- `GET /api/health` - service health check
- `POST /upload` - upload a PDF resume file
- `POST /analyze` - analyze a resume by filename or text
- `POST /recommendation` - recommend careers from provided skills
- `POST /chat` - chat with the AI career assistant

## Notes

- The live backend registers only the active routes defined in `backend/routes/`.
- `backend/routes/career.py`, `backend/routes/chatbot.py`, `backend/routes/resume.py` and the duplicate service modules under `backend/services/` are legacy copies and are not used by `backend/app.py`.
- Ollama access is configured through `OLLAMA_API_URL` and `OLLAMA_MODEL` environment variables.
- The frontend uses `VITE_API_BASE_URL` to target `http://localhost:8000` by default.
