FROM python:3.13-slim

WORKDIR /app

# Устанавливаем Poetry
RUN pip install --no-cache-dir poetry

# Копируем зависимости
COPY pyproject.toml poetry.lock* ./

# Ставим зависимости в системный Python (без виртуального окружения)
RUN poetry config virtualenvs.create false \
    && poetry install --no-root

# Копируем исходники
COPY . .

EXPOSE 8000

# Запуск сервера
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
