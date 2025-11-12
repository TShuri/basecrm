from pydantic import BaseModel, EmailStr
from datetime import datetime


# --- Пользователи ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


# --- Клиенты ---
class ClientBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    status: str = "new"


class ClientCreate(ClientBase):
    pass


class ClientOut(ClientBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
