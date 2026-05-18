from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import whisper, tempfile, os, uuid, requests, edge_tts, time
from dotenv import load_dotenv

# ---------------- ENV ----------------
load_dotenv()
API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise RuntimeError("GOOGLE_API_KEY missing")

# ---------------- APP ----------------
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- AUDIO ----------------
AUDIO_DIR = "audio"
os.makedirs(AUDIO_DIR, exist_ok=True)
app.mount("/audio", StaticFiles(directory=AUDIO_DIR), name="audio")

# ---------------- WHISPER ----------------
print("Loading Whisper...")
stt_model = whisper.load_model("tiny")
print("Whisper Ready ✔")

# ---------------- SESSION ----------------
SESSION = {
    "stage": "idle",      # idle | intro | technical | ended
    "role": None,
    "name": None,
    "history": [],
    "round": 0,
    "max_rounds": 5
}

# ---------------- GEMINI (HARD SAFE) ----------------
def run_gemini_safe(prompt: str) -> str:
    try:
        url = (
            "https://generativelanguage.googleapis.com/v1beta/"
            f"models/gemini-2.0-flash-exp:generateContent?key={API_KEY}"
        )
        res = requests.post(
            url,
            json={"contents": [{"parts": [{"text": prompt}]}]},
            timeout=8,  # ⏱ HARD LIMIT
        )
        data = res.json()
        return data["candidates"][0]["content"]["parts"][0]["text"].strip()
    except Exception as e:
        print("Gemini skipped:", e)
        return ""  # ⛔ NEVER BLOCK

# ---------------- QUESTION GENERATOR ----------------
def generate_question(role: str, round_no: int):
    fallback = [
        f"What are the core responsibilities of a {role}?",
        f"Explain a challenging problem you solved as a {role}.",
        f"How do you approach debugging in your projects?",
        f"Describe a real-world system you have worked on.",
        f"What tools or technologies do you use most frequently?",
    ]

    # Try Gemini only for first 2 rounds
    if round_no <= 2:
        prompt = f"""
You are a professional corporate interviewer.
Ask EXACTLY ONE concise interview question.
No greetings. No filler. No encouragement.
Role: {role}
"""
        q = run_gemini_safe(prompt)
        if q and "?" in q:
            return q

    # Deterministic fallback (fast + safe)
    return fallback[round_no % len(fallback)]

# ---------------- TTS ----------------
async def speak(text: str) -> str:
    filename = f"q_{uuid.uuid4().hex[:6]}.mp3"
    path = os.path.join(AUDIO_DIR, filename)
    await edge_tts.Communicate(text, voice="en-US-AriaNeural").save(path)
    return f"http://127.0.0.1:8000/audio/{filename}"

# ---------------- STT ----------------
@app.post("/speech-to-text")
async def speech_to_text(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    try:
        result = stt_model.transcribe(tmp_path)
        return {"text": result["text"].strip()}
    finally:
        os.remove(tmp_path)

# ---------------- START INTERVIEW ----------------
@app.post("/start-interview")
async def start_interview(role: str):
    SESSION.update({
        "stage": "intro",
        "role": role,
        "name": None,
        "history": [],
        "round": 0,
    })

    q = f"Hello. I will be conducting your {role} interview today. May I know your name?"
    return {
        "question": q,
        "audio": await speak(q),
        "ended": False,
    }

# ---------------- ANSWER HANDLER ----------------
@app.post("/voice-answer")
async def voice_answer(answer: str):

    if SESSION["stage"] == "ended":
        return {
            "question": "The interview has already concluded.",
            "audio": "",
            "ended": True,
        }

    if not answer.strip():
        raise HTTPException(status_code=400, detail="Empty answer")

    SESSION["history"].append(answer)

    # ---- INTRO ----
    if SESSION["stage"] == "intro":
        SESSION["name"] = answer.strip()
        SESSION["stage"] = "technical"

        q = f"Thank you {SESSION['name']}. Please introduce yourself."
        return {
            "question": q,
            "audio": await speak(q),
            "ended": False,
        }

    # ---- TECHNICAL ----
    SESSION["round"] += 1

    # ---- END INTERVIEW ----
    if SESSION["round"] >= SESSION["max_rounds"]:
        SESSION["stage"] = "ended"
        q = "That concludes the interview. Thank you for your time."
        return {
            "question": q,
            "audio": await speak(q),
            "ended": True,
        }

    # ---- NEXT QUESTION ----
    q = generate_question(
        role=SESSION["role"],
        round_no=SESSION["round"],
    )

    return {
        "question": q,
        "audio": await speak(q),
        "ended": False,
    }

# ---------------- REPORT ----------------
@app.get("/generate-report")
async def generate_report():
    if SESSION["stage"] != "ended":
        raise HTTPException(status_code=400, detail="Interview not finished")

    prompt = f"""
Generate a structured interview report.

Candidate: {SESSION['name']}
Role: {SESSION['role']}

Answers:
{SESSION['history']}

Sections:
Overall Score
Technical Skills
Communication
Confidence
Strengths
Weaknesses
Hiring Recommendation
"""
    report = run_gemini_safe(prompt) or "Report unavailable due to API limits."
    return {"report": report}
