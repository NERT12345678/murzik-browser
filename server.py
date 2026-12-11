import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI(title="МурзикИИ Автономный Сервер")

# CORS-настройки для работы онлайн-браузера без блокировок
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Токен подгружается из безопасных настроек бесплатного облака Hugging Face
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")

class PromptRequest(BaseModel):
    prompt: str

@app.post("/api/chat")
async def chat_ai(req: PromptRequest):
    """ Автономный чат и кодинг через бесплатный GitHub AI Marketplace """
    headers = {
        "Authorization": f"Bearer {GITHUB_TOKEN}",
        "Content-Type": "application/json"
    }
    
    # Используем официальную мощную модель Llama-3-70b-Instruct, встроенную в GitHub
    payload = {
        "messages": [
            {"role": "system", "content": "Ты МурзикИИ, встроенный в браузер кошачий суперагент. Ты помогаешь программистам писать чистый код, проверять промокоды и тестировать верстку."},
            {"role": "user", "content": req.prompt}
        ],
        "model": "meta-llama-3-70b-instruct",
        "temperature": 0.7,
        "max_tokens": 2048
    }
    
    try:
        # Официальный рабочий URL-эндпоинт интеграции GitHub Models
        response = requests.post(
            "https://azure.com",
            headers=headers,
            json=payload
        )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.text)
            
        return {"response": response.json()['choices'][0]['message']['content']}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка МурзикИИ: {str(e)}")
