from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# 🔓 Permitir conexión desde frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en producción puedes restringir esto
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 📩 Modelo de entrada
class ChatRequest(BaseModel):
    message: str

# 🧠 Endpoint del chatbot
@app.post("/chat")
def chat(req: ChatRequest):
    mensaje = req.message.lower().strip()

    print("Mensaje recibido:", mensaje)  # 👈 DEBUG (puedes quitarlo después)

    # 🧠 Respuestas básicas (puedes expandir esto)
    if "hola" in mensaje:
        return {"reply": "¡Hola! Soy el asistente de OxByte. ¿En qué puedo ayudarte?"}

    elif "precio" in mensaje or "costo" in mensaje:
        return {"reply": "Nuestros precios varían según el servicio. ¿Qué necesitas exactamente?"}

    elif "servicio" in mensaje:
        return {"reply": "Ofrecemos mantenimiento de computadoras, instalación, reparación y más."}

    elif "gracias" in mensaje:
        return {"reply": "¡Con gusto! Estoy aquí para ayudarte."}

    # 🔁 Respuesta por defecto (ya no rompe)
    return {"reply": f"Entiendo: '{mensaje}'. Cuéntame más para poder ayudarte mejor."}

# 🏠 Ruta base (por si entras al root)
@app.get("/")
def home():
    return {"mensaje": "Backend OxByte funcionando correctamente"}