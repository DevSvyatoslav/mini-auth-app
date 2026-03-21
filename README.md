# 🔐 Mini Auth App

Простое приложение для аутентификации (регистрация, логин, защищённый профиль) на FastAPI + SQLite + простой фронтенд (HTML, CSS, JS).

## 🚀 Функции

- Регистрация с проверкой уникальности username и email
- Вход с выдачей JWT-токена
- Защищённый эндпоинт `/users/me` для получения данных текущего пользователя
- Фронтенд на чистом JS с хранением токена в `localStorage`
- Пароли хешируются через `pbkdf2_sha256` (без проблем с bcrypt)

## 🛠️ Технологии

Бэкенд: FastAPI, SQLAlchemy + SQLite, Pydantic, JWT (python-jose), Passlib  
Фронтенд: HTML5, CSS3, Vanilla JS (async/await, fetch)

## 📦 Установка и запуск

<pre><code># Клонируем репозиторий
git clone https://github.com/DevSvyatoslav/mini-auth-app.git
cd mini-auth-app/backend

# Создаём виртуальное окружение (Python 3.12+)
python -m venv venv
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Устанавливаем зависимости
pip install -r requirements.txt

# Запускаем сервер
uvicorn main:app --reload
</code></pre>

Фронтенд откройте, перейдя в папку `frontend` и дважды кликнув по `login.html`.

## 📁 Структура проекта

<pre>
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
</pre>

## 🧪 Тестирование

Примеры запросов:

**POST /register**
<pre><code>{
  "username": "test",
  "email": "test@example.com",
  "password": "123456"
}</code></pre>

**POST /login**
<pre><code>{
  "username": "test",
  "password": "123456"
}</code></pre>

Ответ:
<pre><code>{
  "access_token": "...",
  "token_type": "bearer"
}</code></pre>

**GET /users/me**  
Заголовок: `Authorization: Bearer &lt;token&gt;`

## 🤝 Лицензия

MIT License  
Copyright (c) 2026 DevSvyatoslav

Дополнительный файл `LICENSE` с полным текстом лицензии прилагается в репозитории.

## ✍️ Автор

[DevSvyatoslav](https://github.com/DevSvyatoslav)
