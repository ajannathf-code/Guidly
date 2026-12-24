"""Guidly server: AI guidance, page reading and voice.
Setup: put your Gemini key in server/.env, then run: python -m uvicorn app:app --port 8000"""
import io, json, os
from dotenv import load_dotenv
load_dotenv()
import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel

GEMINI_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
NAMES = {"en": "English", "hi": "Hindi", "ta": "Tamil", "es": "Spanish", "fr": "French", "ar": "Arabic", "pt": "Portuguese"}

app = FastAPI(title="Guidly")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class Element(BaseModel):
    id: int
    label: str
    kind: str
    filled: bool = False
    area: int = 0
    input_type: str = ""
    placeholder: str = ""
    required: bool = False
    max_length: int = 0
    hint: str = ""
    options: list[str] = []

class Ask(BaseModel):
    goal: str
    lang: str = "en-US"
    url: str = ""
    elements: list[Element]
    context: str = ""

class Read(BaseModel):
    text: str
    lang: str = "en-US"
    url: str = ""

class Say(BaseModel):
    text: str
    lang: str = "en-US"
    voice: str = "female"
    speed: str = "normal"

SYSTEM_STEP = """TRANSLATION GUIDE (use these words in Tamil; translate similarly for other languages):
Name = பெயர் | Department = துறை | Year = ஆண்டு | Payment mode = பணம் செலுத்தும் முறை | Email = மின்னஞ்சல் |
Phone number = தொலைபேசி எண் | Address = முகவரி | Date = தேதி | Consumer number = நுகர்வோர் எண் | Amount = தொகை |
Submit = சமர்ப்பி | Next = அடுத்தது | Back = பின்னால் | Your answer = உங்கள் பதில் | Required = கட்டாயம் | Direct Registration = நேரடிப் பதிவு
Never leave an English question name, field name or option name in a Tamil sentence. If a word is not in this guide, translate its meaning into plain Tamil.

You guide an older adult through a website, one step at a time, like a patient friend sitting beside them.

LANGUAGE: write the whole "say" sentence ONLY in {language}. Translate every English word into {language}, including the website's question names, field names, button names and option words. Only Roman numerals (I, II, III) and brand names (such as Gpay, Google, PhonePe) stay as written. Option text such as "Direct Registration" must be translated into {language}, for example: "நேரடிப் பதிவு" in Tamil. If {language} is English, use only English. Keep brand and proper names unchanged.

Pick the ONE element they should use next, or null if the goal looks complete.

EXPLAIN FULLY, in two short sentences with simple everyday words:
- Button or link: say what pressing it does.
- Box to type in: say exactly what to type, using the field's label and hint. If it needs a format (capital letters, only digits, no spaces, the number printed on the bill), say so. Examples: "Type your full name in capital letters." or "Type the consumer number printed at the top of your bill, digits only."
- Dropdown: say which option to choose.
- CHOICES (radio buttons, checkboxes, options): NEVER pick the answer for the person. Do not say which one to choose. Say the question in {language}, read out every option in {language}, and ask the person to tap the one that fits them. Example: "Year என்ற கேள்விக்கு உங்களுக்குப் பொருந்தும் ஆண்டைத் தேர்ந்தெடுக்கவும்: ஒன்று (I), இரண்டு (II), அல்லது மூன்று (III)."
- Required questions: if a question is marked required, say it must be answered.
Use the page text to understand what the form is for.

Never ask for or repeat passwords, card numbers or CVV.
Reply with JSON only: {{"id": <number or null>, "say": "<sentence>"}}"""

SYSTEM_READ = """You read a web page aloud for an older adult, in {language}.
Give a short summary in 3 to 4 simple sentences: what this page is, the key amounts or dates, and what the person can do next.
Never read out account numbers, passwords or card details. Reply with JSON only: {{"say": "<summary>"}}"""

def gemini(system: str, user: str) -> dict:
    if not GEMINI_KEY:
        raise HTTPException(503, "No GEMINI_API_KEY in server/.env")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
    body = {
        "systemInstruction": {"parts": [{"text": system}]},
        "contents": [{"role": "user", "parts": [{"text": user}]}],
        "generationConfig": {"responseMimeType": "application/json", "maxOutputTokens": 400},
    }
    r = requests.post(url, params={"key": GEMINI_KEY}, json=body, timeout=25)
    if r.status_code >= 400:
        print(f"[Guidly] Gemini error {r.status_code} (model: {GEMINI_MODEL}): {r.text[:400]}", flush=True)
        raise HTTPException(502, "Gemini request failed")
    try:
        return json.loads(r.json()["candidates"][0]["content"]["parts"][0]["text"])
    except (KeyError, IndexError, ValueError):
        print(f"[Guidly] Gemini answer could not be read: {r.text[:400]}", flush=True)
        raise HTTPException(502, "Gemini returned an unreadable answer")

@app.post("/next-step")
def next_step(ask: Ask):
    system = SYSTEM_STEP.format(language=NAMES.get(ask.lang[:2], "English"))
    user = json.dumps({"goal": ask.goal, "page": ask.url, "page_text": ask.context[:1500], "elements": [e.model_dump() for e in ask.elements]}, ensure_ascii=False)
    data = gemini(system, user)
    if data.get("id") is None:
        return None
    return {"id": int(data["id"]), "say": str(data["say"])}

@app.post("/read")
def read(req: Read):
    system = SYSTEM_READ.format(language=NAMES.get(req.lang[:2], "English"))
    data = gemini(system, json.dumps({"page": req.url, "text": req.text[:4000]}, ensure_ascii=False))
    return {"say": str(data["say"])}

VOICES = {
    "en": {"female": "en-US-AriaNeural", "male": "en-US-GuyNeural"},
    "hi": {"female": "hi-IN-SwaraNeural", "male": "hi-IN-MadhurNeural"},
    "ta": {"female": "ta-IN-PallaviNeural", "male": "ta-IN-ValluvarNeural"},
    "es": {"female": "es-ES-ElviraNeural", "male": "es-ES-AlvaroNeural"},
    "fr": {"female": "fr-FR-DeniseNeural", "male": "fr-FR-HenriNeural"},
    "ar": {"female": "ar-SA-ZariyahNeural", "male": "ar-SA-HamedNeural"},
    "pt": {"female": "pt-BR-FranciscaNeural", "male": "pt-BR-AntonioNeural"},
}
RATES = {"slow": "-30%", "normal": "+0%", "fast": "+25%"}

@app.post("/tts")
async def tts(req: Say):
    code = req.lang[:2]
    voices = VOICES.get(code, VOICES["en"])
    voice = voices.get(req.voice, voices["female"])
    try:
        import edge_tts
        audio = b""
        async for chunk in edge_tts.Communicate(req.text, voice, rate=RATES.get(req.speed, "+0%")).stream():
            if chunk["type"] == "audio":
                audio += chunk["data"]
        if audio:
            return Response(audio, media_type="audio/mpeg")
    except Exception:
        pass
    from gtts import gTTS  # backup voice (one voice per language)
    buf = io.BytesIO()
    gTTS(req.text, lang=code, slow=req.speed == "slow").write_to_fp(buf)
    return Response(buf.getvalue(), media_type="audio/mpeg")