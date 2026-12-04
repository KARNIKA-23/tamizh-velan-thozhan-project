# Tamizh Velan Thozhan

A voice-first agriculture assistant for Tamil-speaking farmers.

- `frontend/`  the website (plain HTML, CSS, JavaScript) including the Tamil + English chat widget
- `backend/`   the chatbot API (Python, FastAPI + LangChain + Gemini)

## Run it

1. Get a Gemini API key from Google AI Studio.
2. In a terminal:

   ```bash
   cd backend
   python -m venv .venv
   # Windows: .venv\Scripts\activate      macOS/Linux: source .venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env        # Windows: copy .env.example .env
   # open .env and paste your key after GOOGLE_API_KEY=
   uvicorn app:app --reload --port 8000
   ```

3. Open http://localhost:8000 and click the green chat button at the bottom right.

The backend also serves the website, so no extra setup is needed. You can also chat in
the terminal with `python chatbot.py`.

## How the chat works

- Language buttons in the chat header: **Auto** (answers in the language you write in),
  **தமிழ்** (always Tamil) and **English** (always English).
- The mic button lets you speak your question (Chrome or Edge).
- If the server is not running, Tamil questions that match the built-in list still get a
  short offline answer; everything else shows a "server not connected" message.

## API

`POST /api/chat`

```json
{ "message": "நெல் விதைப்புக்கு நல்ல நேரம் எது?",
  "history": [{ "role": "user", "content": "..." }, { "role": "assistant", "content": "..." }],
  "language": "auto" }
```

Response: `{ "reply": "..." }`. `GET /api/health` shows whether the key is configured.

## Hosting the website and backend in different places

1. Deploy `backend/` to a Python host and set `GOOGLE_API_KEY` there (as an environment variable).
2. In `frontend/script.js`, set `var CHAT_API_URL = "https://your-backend.example.com/api/chat";`
3. On the backend, set `ALLOWED_ORIGINS=https://your-website-address`.

## Keep your key safe

The API key lives only in `backend/.env` on the server. Never put it in `frontend/` files,
and never commit `.env` (the included `.gitignore` already skips it).
