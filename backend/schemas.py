from pydantic import BaseModel, EmailStr
from datetime import datetime
from enum import Enum


# --- Enums ---
class ClientStatus(str, Enum):
    new = "new"
    in_work = "in_work"
    done = "done"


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
    status: ClientStatus = ClientStatus.new


class ClientCreate(ClientBase):
    pass


class ClientUpdate(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    phone: str | None = None
    status: ClientStatus | None = None


class ClientOut(ClientBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
