# Todo App

Приложение для управления списком задач, разработанное на React + Node.js (Express) с использованием Material UI и PostgreSQL.

## Технологии

- **Frontend**: React, TypeScript, Material UI, React Router
- **Backend**: Node.js, Express, TypeScript, Prisma
- **База данных**: PostgreSQL

## Структура проекта

```
todo-app/
├── backend/          # Backend приложение (Express)
├── frontend/         # Frontend приложение (React)
└── README.md
```

## Установка и запуск

### Backend

1. Перейдите в директорию backend:
```bash
cd backend
```

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```bash
DATABASE_URL="postgresql://postgresql:postgresql@localhost:5432/todo_db?schema=public"
PORT=3001
NODE_ENV=development
AUTO_SEED=true
```

4. Запустите миграции Prisma:
```bash
npm run prisma:migrate
```

5. (Опционально) Заполните базу данных тестовыми данными:
```bash
npm run seed
```

6. Запустите сервер разработки:
```bash
npm run dev
```

Backend будет доступен на `http://localhost:3001`

### Frontend

1. Перейдите в директорию frontend:
```bash
cd frontend
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите сервер разработки:
```bash
npm run dev
```

Frontend будет доступен на `http://localhost:3000`

## Функционал

- ✅ Отображение списка задач
- ✅ Создание новой задачи
- ✅ Удаление задачи
- ✅ Отметка задачи как выполненной
- ✅ Пагинация
- ✅ Поиск по названию задачи
- ✅ Адаптивный дизайн
