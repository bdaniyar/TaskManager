from fastapi import FastAPI
from api import api
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.include_router(api.router)



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # или конкретный адрес фронта
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
