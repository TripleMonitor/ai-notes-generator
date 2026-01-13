from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
import os
from dotenv import load_dotenv
load_dotenv()
app = FastAPI()

# Load API key from .env file
client = Groq(api_key=os.getenv("GROQ_API_KEY"))
origins = [
    "http://localhost:3000",
]
#Allow frontend running on localhost:3000 to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello, world!"}


@app.post("/transcribe")
async def transcribe_audio(file: UploadFile):

# Save the uploaded file temporarily
    with open("temp_audio.mp3", "wb") as audio:
        audio.write(await file.read())
    

# Using Groq Ai model to transcribe the audio    
    with open("temp_audio.mp3", "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            model="whisper-large-v3",
            file=audio_file
        )

    transcript_text = transcription.text

 # Summarize the transcript using Groq AI chat model
    summary = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "user", "content": f"Summarize this:\n{transcript_text}"}
        ]
    )
    

# Send back transcript and summary
    return {
        "transcript": transcript_text,
        "summary": summary.choices[0].message.content,
    }
    