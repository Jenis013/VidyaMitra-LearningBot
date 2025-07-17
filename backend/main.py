from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai

app = FastAPI()

# CORS setup to allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini 1.5 Flash
genai.configure(api_key="AIzaSyAZ2p-LFX9RWcdi8S2BMuoYgeIWhAyuOFE")
model = genai.GenerativeModel("gemini-1.5-flash")

@app.post("/ask")
async def ask_question(req: Request):
    body = await req.json()
    question = body.get("question")
    lang = body.get("language", "en")

    prompt = (
    f"Explain the topic '{question}' in simple {lang} language. "
    "keep it easy to understand for school students. "
    "Include examples if helpful. Avoid complex grammar.")


    response = model.generate_content(prompt)

    return {"response": response.text}
