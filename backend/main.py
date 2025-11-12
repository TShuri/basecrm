from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import models, database, auth, clients

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="CRM Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(clients.router)
