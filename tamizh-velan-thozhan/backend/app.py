"""
Tamizh Velan Thozhan - web API for the chatbot (FastAPI)

Endpoints
  POST /api/chat    {"message": "...", "history": [...], "language": "auto|ta|en"} -> {"reply": "..."}
  GET  /api/health  quick status check

Run (from this backend/ folder):
  uvicorn app:app --reload --port 8000
Then open http://localhost:8000  (this server also serves the ../frontend website).
"""

import logging
import os
import time
from collections import defaultdict, deque
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

import chatbot

load_dotenv()
logger = logging.getLogger("tamizh-velan-thozhan")

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"
RATE_LIMIT_PER_MINUTE = int(os.getenv("RATE_LIMIT_PER_MINUTE", "20"))
# Comma-separated list of website addresses allowed to call this API from another host,
# for example "https://tamizh_velan_thozhan.com". "*" is fine for local development.
ALLOWED_ORIGINS = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()]

app = FastAPI(title="Tamizh Velan Thozhan Chatbot API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class HistoryItem(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    history: list[HistoryItem] = Field(default_factory=list, max_length=20)
    language: Literal["auto", "ta", "en"] = "auto"


class ChatResponse(BaseModel):
    reply: str


# Very small in-memory rate limiter so one visitor cannot use up your Gemini quota.
_hits: dict[str, deque] = defaultdict(deque)


def check_rate_limit(client_id: str) -> None:
    now = time.monotonic()
    window = _hits[client_id]
    while window and now - window[0] > 60:
        window.popleft()
    if len(window) >= RATE_LIMIT_PER_MINUTE:
        raise HTTPException(status_code=429, detail="Too many requests. Please wait a minute and try again.")
    window.append(now)


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "model": chatbot.MODEL_NAME,
        "api_key_configured": bool(os.getenv("GOOGLE_API_KEY")),
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat(payload: ChatRequest, request: Request):
    check_rate_limit(request.client.host if request.client else "unknown")

    message = payload.message.strip()
    if not message:
        raise HTTPException(status_code=422, detail="Message is empty.")

    try:
        reply = await chatbot.generate_reply(
            message,
            [item.model_dump() for item in payload.history],
            payload.language,
        )
    except chatbot.ChatbotConfigError as error:
        logger.error("Chatbot is not configured: %s", error)
        raise HTTPException(status_code=503, detail="The chatbot is not configured on the server.")
    except Exception:
        logger.exception("Gemini request failed")
        raise HTTPException(status_code=502, detail="The AI service is unavailable right now.")

    return ChatResponse(reply=reply or "...")


# Serve the website from ../frontend (mounted last so /api/* keeps working).
if FRONTEND_DIR.joinpath("index.html").exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
