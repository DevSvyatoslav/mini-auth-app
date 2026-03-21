 # 🔐 Mini Auth App

Простое приложение для аутентификации (регистрация, логин, защищённый профиль) на FastAPI + SQLite + простой фронтенд (HTML, CSS, JS).

## 🚀 Функции

- Регистрация с проверкой уникальности username и email
- Вход с выдачей JWT-токена
- Защищённый эндпоинт /users/me для получения данных текущего пользователя
- Фронтенд на чистом JS с хранением токена в localStorage
- Пароли хешируются через pbkdf2_sha256 (без проблем с bcrypt)

## 🛠️ Технологии

Бэкенд: FastAPI, SQLAlchemy + SQLite, Pydantic, JWT (python-jose), Passlib  
Фронтенд: HTML5, CSS3, Vanilla JS (async/await, fetch)

## 📦 Установка и запуск

1. Клонируйте репозиторий:
   git clone https://github.com/DevSvyatoslav/mini-auth-app.git
   cd mini-auth-app/backend

2. Создайте виртуальное окружение (Python 3.12+):
   python -m venv venv
   source venv/bin/activate      # Linux/Mac
   venv\Scripts\activate          # Windows

3. Установите зависимости:
   pip install -r requirements.txt

4. Запустите сервер:
   uvicorn main:app --reload

5. Откройте фронтенд:
   Перейдите в папку frontend и откройте login.html в браузере (можно дважды кликнуть).

## 📁 Структура проекта

backend/
├── config.py          # Переменные окружения
├── database.py        # Настройка SQLite
├── models.py          # SQLAlchemy модель User
├── schemas.py         # Pydantic схемы
├── crud.py            # Работа с БД
├── auth.py            # JWT и хеширование
├── main.py            # FastAPI приложение
└── requirements.txt

frontend/
├── login.html
├── register.html
├── main.html
├── script.js
└── style.css

## 🧪 Тестирование

Примеры запросов:

POST /register
{
  "username": "test",
  "email": "test@example.com",
  "password": "123456"
}

POST /login
{
  "username": "test",
  "password": "123456"
}
Ответ: {"access_token": "...", "token_type": "bearer"}

GET /users/me
Заголовок: Authorization: Bearer <token>

## 🤝 Лицензия

MIT

## ✍️ Автор

DevSvyatoslav
