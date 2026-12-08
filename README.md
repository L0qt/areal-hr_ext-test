Тестовое задание Areal HR

Инструментарий

- **ОС:** Windows 11 + WSL2 (Ubuntu 24.04)
- **IDE:** Visual Studio Code (расширения: Vue - Official, Docker, ESLint)
- **Node.js:** 22.x
- **PostgreSQL:** 17 (запуск через Docker-контейнер)
- **Backend:** NestJS 10, `pg`, `node-pg-migrate`
- **Frontend:** Vue 3.5, Quasar, Vite

Структура проекта

areal-hr-test-2025/
├── api/                  # Backend (NestJS)
├── app/                  # Frontend (Vue + Quasar)
├── containers/           # Dockerfile'ы
├── docs/                 # Документация и схемы
├── .env.example
└── README.md
