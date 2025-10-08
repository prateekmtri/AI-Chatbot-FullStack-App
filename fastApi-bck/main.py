# main.py

from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv

# ==> YEH NAYI CHEEZEIN IMPORT KARO
from fastapi.middleware.cors import CORSMiddleware

from langchain_logic import get_chatbot_response

load_dotenv()
app = FastAPI()

# ==> YEH NAYA CODE ADD KARO
# CORS Middleware ko setup kar rahe hain
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
#
# <== YAHAN TAK

class ChatRequest(BaseModel):
    question: str

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    response = get_chatbot_response(request.question)
    return {"answer": response}

@app.get("/")
def read_root():
    return {"message": "Chatbot API chal raha hai!"}