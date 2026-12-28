# Портфолио API (Node.js + Express + PostgreSQL)

REST API для хранения данных о проектах портфолио. Разработано в рамках лабораторной работы №8 (ЛР №28) по дисциплине «ИнИС».

## Стек
- Node.js
- Express.js
- PostgreSQL (драйвер `pg`)
- dotenv (конфигурация)
- nodemon (разработка)

## Установка и запуск

1. Клонировать репозиторий:
   ```bash
   git clone https://github.com/shabArturo/Portfolio_API_Lab8_InIS.git
   cd Portfolio_API_Lab8_InIS
Установить зависимости:

bash
npm install
Создать файл .env в корне проекта:

env
PORT=5000
DATABASE_URL=postgresql://postgres:ТВОЙ_ПАРОЛЬ@localhost:5432/portfolio_db
Убедиться, что служба PostgreSQL запущена, и база portfolio_db создана.

Запустить сервер:

bash
npm run dev
Сервер: http://localhost:5000

Таблица projects создаётся автоматически при старте сервера.