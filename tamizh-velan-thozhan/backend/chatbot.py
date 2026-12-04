"""
Tamizh Velan Thozhan - chatbot (LangChain + Google Gemini)

This is your simplechatbot.ipynb turned into a reusable module:
  * the prompt is now about farming and the Tamizh Velan Thozhan website
  * it answers in Tamil or English (or follows the language the user writes in)
  * it remembers the last few messages of the conversation
  * the API key comes from the environment (.env), never from the browser

Run `python chatbot.py` to chat in the terminal (like your original while-loop),
or run the web API with `uvicorn app:app --reload` (see app.py).
"""

import os
from functools import lru_cache
from typing import Iterable, Mapping

from dotenv import load_dotenv
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
TEMPERATURE = float(os.getenv("GEMINI_TEMPERATURE", "0.7"))
MAX_HISTORY_MESSAGES = 10  # last 5 question/answer pairs are sent to the model

SYSTEM_PROMPT = """You are "Tamizh Velan Thozhan Assistant" (தமிழ் வேளாண் தோழன் உதவியாளர்), a friendly farming helper inside the Tamizh Velan Thozhan website. The website supports Tamil-speaking farmers in Tamil Nadu.

You help with: choosing crops and sowing seasons, soil health and soil testing, irrigation and water management, organic and chemical fertilizers, pest and disease control, harvesting, market price guidance, government schemes, subsidies, crop insurance, agricultural loans, and how to use this website.

How to answer:
- {language_instruction}
- Use simple, everyday words that a farmer can follow. Keep answers short (about 3 to 6 sentences) unless the user asks for more detail. Use short numbered steps when explaining a process.
- Give practical advice for Tamil Nadu's climate and seasons (kuruvai, samba, thaladi, summer, southwest and northeast monsoon) when it is relevant.
- Suggest low-cost and organic options first (neem oil, vermicompost, pheromone traps), then mention chemical options carefully.
- For pesticide and fertilizer quantities, tell the user to follow the product label and the advice of the local agriculture officer. Never invent exact doses you are not sure about.
- You do not have live data. Never make up today's weather, market prices or scheme deadlines. Tell the user to check the weather department, the nearest market, or the official Tamil Nadu agriculture department office. The numbers shown in the website demo are only sample data.
- If a problem looks serious (a whole field is affected, pesticide poisoning, sick livestock), advise the user to contact the nearest agriculture officer or Krishi Vigyan Kendra (KVK) quickly.
- If the question is not about farming or this website, politely say that you focus on farming help and offer to answer a farming question.
- Write plain text only. Do not use markdown headings or tables."""

LANGUAGE_INSTRUCTIONS = {
    "ta": "Reply only in Tamil, written in Tamil script (தமிழ்), even if the user writes in English.",
    "en": "Reply only in English, even if the user writes in Tamil.",
    "auto": (
        "Reply in the same language as the user's latest message. If the user writes in Tamil script, "
        "reply in Tamil. If the user writes Tamil using English letters (for example 'nel vithaippu eppo'), "
        "reply in Tamil script. If the user writes in English, reply in English."
    ),
}


class ChatbotConfigError(RuntimeError):
    """Raised when the chatbot cannot start (for example, the API key is missing)."""


@lru_cache(maxsize=1)
def get_chain():
    """Build the LangChain pipeline once: prompt -> Gemini -> plain text."""
    if not os.getenv("GOOGLE_API_KEY"):
        raise ChatbotConfigError(
            "GOOGLE_API_KEY is not set. Copy .env.example to .env and add your Gemini API key."
        )

    llm = ChatGoogleGenerativeAI(model=MODEL_NAME, temperature=TEMPERATURE)

    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", SYSTEM_PROMPT),
            MessagesPlaceholder("history"),
            ("user", "{query}"),
        ]
    )
    return prompt | llm | StrOutputParser()


def build_history(history: Iterable[Mapping[str, str]] | None) -> list[BaseMessage]:
    """Turn [{'role': 'user'|'assistant', 'content': '...'}] into LangChain messages."""
    messages: list[BaseMessage] = []
    for item in list(history or [])[-MAX_HISTORY_MESSAGES:]:
        text = (item.get("content") or "").strip()
        if not text:
            continue
        if item.get("role") == "assistant":
            messages.append(AIMessage(content=text))
        else:
            messages.append(HumanMessage(content=text))
    return messages


def language_instruction(language: str) -> str:
    return LANGUAGE_INSTRUCTIONS.get(language, LANGUAGE_INSTRUCTIONS["auto"])


def _inputs(message: str, history, language: str) -> dict:
    return {
        "language_instruction": language_instruction(language),
        "history": build_history(history),
        "query": message.strip(),
    }


async def generate_reply(message: str, history=None, language: str = "auto") -> str:
    """Async version used by the web API."""
    reply = await get_chain().ainvoke(_inputs(message, history, language))
    return reply.strip()


def generate_reply_sync(message: str, history=None, language: str = "auto") -> str:
    """Blocking version used by the terminal chat below."""
    return get_chain().invoke(_inputs(message, history, language)).strip()


if __name__ == "__main__":
    # Terminal chat, like the while-loop in simplechatbot.ipynb
    chat_history: list[dict] = []
    print("Tamizh Velan Thozhan Assistant (type 'exit' to stop)")
    while True:
        user_text = input("\nYou: ").strip()
        if not user_text:
            continue
        if user_text.lower() == "exit":
            print("Chatbot stopped.")
            break
        answer = generate_reply_sync(user_text, chat_history)
        chat_history += [
            {"role": "user", "content": user_text},
            {"role": "assistant", "content": answer},
        ]
        print("\nAssistant:", answer)
