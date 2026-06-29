# CareerCraft AI

CareerCraft AI is a React + TypeScript + Tailwind CSS application that connects to a Python Flask backend for resume analysis, career recommendations, and an AI chatbot.

## Frontend

- Built with Vite, React, and TypeScript.
- Uses `src/api.ts` as the frontend API layer.
- Default API base URL is `http://localhost:8000` via `VITE_API_BASE_URL`.

## Backend

- Flask app serves resume upload, analysis, recommendation, and chat endpoints.
- Active backend endpoints:
  - `GET /api/health`
  - `POST /upload`
  - `POST /analyze`
  - `POST /recommendation`
  - `POST /chat`
- Ollama integration is handled through REST calls to `OLLAMA_API_URL`.

## Local Setup

1. Start the Flask backend:

   ```bash
   cd backend
   python -m venv .venv
   .venv\\Scripts\\activate  # Windows
   pip install -r requirements.txt
   python app.py
   ```

2. Run the frontend:

   ```bash
   cd ..
   npm install
   npm run dev
   ```

3. Open the app in your browser and verify the routes in the frontend.

## Notes

- The project contains legacy backend route/service files that are not imported by `backend/app.py`.
- `backend/README.md` now documents the actual active backend endpoints.
