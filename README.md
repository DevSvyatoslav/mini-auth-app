# Mini Auth App

Учебное приложение регистрации и входа на FastAPI, SQLAlchemy 2.1, SQLite и HTML/CSS/JavaScript. Backend также раздаёт frontend, поэтому CORS для локального запуска не требуется.

## Возможности

- Регистрация с проверкой имени пользователя и email
- Вход по имени пользователя и паролю
- JWT-доступ к `GET /users/me`
- Argon2-хеширование новых паролей
- Автоматический переход со старых PBKDF2-хешей на Argon2 после успешного входа
- Проверка `/health`, включая соединение с базой данных
- Swagger UI по адресу `/docs`
- Автоматический запуск тестов и проверка JavaScript через GitHub Actions

Frontend хранит bearer-токен в `localStorage` для простоты учебного примера. Для production-приложения стоит перейти на защищённые HttpOnly-cookie и добавить защиту от CSRF.

## Запуск

Нужен Python 3.10 или новее.

```bash
git clone https://github.com/DevSvyatoslav/mini-auth-app.git
cd mini-auth-app
python -m venv .venv
```

Активируйте окружение:

```bash
# Linux/macOS
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1
```

Создайте `.env` из шаблона и задайте собственный секретный ключ:

```bash
cp .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Скопируйте выведенное значение в `SECRET_KEY` в `.env`. Не публикуйте этот файл.

```bash
python -m pip install -r backend/requirements.txt
cd backend
uvicorn main:app --reload
```

Откройте <http://127.0.0.1:8000>. По умолчанию используется `backend/test.db`; URL базы и время жизни токена можно задать в `.env`.

## API

`POST /register`

```json
{
  "username": "svyatoslav",
  "email": "svyatoslav@example.com",
  "password": "a-secure-password"
}
```

`POST /login`

```json
{
  "username": "svyatoslav",
  "password": "a-secure-password"
}
```

Login возвращает `access_token` и `token_type`. Передайте токен как `Authorization: Bearer <token>` в запросе `GET /users/me`.
`GET /health` возвращает `{"status": "ok"}`, если приложение может обратиться к базе данных.

## Тесты

Из корня проекта установите зависимости разработки и запустите тесты:

```bash
python -m pip install -r backend/requirements-dev.txt
cd backend
python -m pytest
```

## Зависимости и хеши паролей

Зависимости backend зафиксированы в `backend/requirements.txt`; тестовые — в `backend/requirements-dev.txt`. Passlib оставлен только для чтения старых PBKDF2-хешей. После успешного входа такой хеш автоматически заменяется на Argon2; новые пароли сразу хешируются Argon2.

## Лицензия

MIT. См. [`LICENSE`](LICENSE).
