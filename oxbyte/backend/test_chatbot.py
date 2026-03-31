from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Message(BaseModel):
message: str

@app.post("/api/chatbot")
def chatbot(data: Message):
return {"response": "OxByte dice: " + data.message}
