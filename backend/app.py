from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
import os
from dotenv import load_dotenv

# --------------------------
# Setup
# --------------------------
load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Allow all origins (change in production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------
# Gemini Model
# --------------------------
model = genai.GenerativeModel("gemini-1.5-flash")

# --------------------------
# Request Schemas
# --------------------------
class ChatRequest(BaseModel):
    query: str

class SummarizeRequest(BaseModel):
    text: str

# --------------------------
# Chat Endpoint
# --------------------------
@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        print("👉 Incoming query:", request.query)

        response = model.generate_content(request.query)

        print("👉 Gemini raw response:", response)

        # Safely extract text
        answer = None
        if hasattr(response, "text") and response.text:
            answer = response.text
        elif hasattr(response, "candidates") and response.candidates:
            parts = response.candidates[0].content.parts
            if parts and hasattr(parts[0], "text"):
                answer = parts[0].text

        if not answer:
            answer = "No response from Gemini."

        return {"answer": answer}

    except Exception as e:
        print("❌ Error in chat_endpoint:", e)
        return {"answer": f"Error: {str(e)}"}


# --------------------------
# Summarize Endpoint
# --------------------------
@app.post("/summarize")
async def summarize_endpoint(request: SummarizeRequest):
    try:
        prompt = f"Summarize the following text in 3–4 sentences:\n\n{request.text}"
        response = model.generate_content(prompt)
        return {"summary": response.text}
    except Exception as e:
        return {"summary": f"Error: {str(e)}"}
