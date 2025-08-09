# Club Dorado - Full Project
This is the complete full-stack virtual-casino app "Club Dorado" (virtual currency only).

## Quick start (using Docker)
1. Install Docker Desktop.
2. Copy `.env` from `.env.example` and configure if needed.
3. Run: `docker-compose up --build`
4. Frontend: http://localhost:5173
   Backend API: http://localhost:4000/api

Demo user: username `demo`, password `demopass`

Admin: set ADMIN_KEY in env and in browser localStorage as `cd_admin_key` to use Admin Dashboard.

## Structure
- backend/: Node + Express + MongoDB models & controllers
- frontend/: React + Vite + Tailwind + Framer Motion
- docker-compose.yml to run Mongo, backend, frontend

Assets (logo + audio) included in `frontend/public/assets/`

Notes:
- All currency is virtual. This project is for demo/entertainment only.
- For production, secure JWT secrets and use HTTPS and a managed DB.
