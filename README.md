# Library API — Express.js + MongoDB

REST API для "Библиотеки" по заданию: Users/Books CRUD, 404/500, JSON-ответы, CORS, логирование `originalUrl`, структура проекта.

## Быстрый старт

1. Установи зависимости:
```bash
npm i
```

2. Создай `.env` из примера:
```bash
cp .env.example .env
```
Отредактируй при необходимости:
```
PORT=3005
MONGODB_URI=mongodb://127.0.0.1:27017/library
```

3. Запусти MongoDB (локально или в Docker).

4. Старт сервера:
```bash
npm run dev   # nodemon
# или
npm start     # prod
```

Сервер: `http://127.0.0.1:3005` (префикс API: `/api`).

## Маршруты

### Users
- GET    /api/users
- GET    /api/users/:id
- POST   /api/users
- PUT    /api/users/:id
- PATCH  /api/users/:id
- DELETE /api/users/:id
- GET    /api/users/:id/books
- POST   /api/users/:id/books
- DELETE /api/users/:id/books/:bookId

### Books
- GET    /api/books
- GET    /api/books/:id
- POST   /api/books
- PUT    /api/books/:id
- PATCH  /api/books/:id
- DELETE /api/books/:id

## Ошибки
- 404 — неизвестный маршрут или сущность не найдена
- 400 — ошибки валидации
- 409 — дубликат уникального поля
- 500 — внутренние ошибки

## Postman
В окружении **Library API Environment** установи:
```
api_url = http://127.0.0.1:3005/api
```
