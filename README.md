# Auth + Dashboard — Frontend Developer Intern Assignment

A full-stack web app with **React/Next.js** frontend and **Node.js/Express** backend: auth (signup/login), JWT-protected dashboard, user profile, and tasks CRUD with search/filter.

## Tech stack

| Layer   | Stack |
|--------|--------|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, TailwindCSS |
| Backend  | Node.js, Express, Mongoose |
| Database | MongoDB |
| Auth     | JWT (Bearer), bcrypt password hashing |

## Project structure

```
auth-dashboard-app/
├── frontend/          # Next.js app
│   └── src/
│       ├── app/       # Routes: /, /login, /signup, /dashboard, /dashboard/tasks, /dashboard/profile
│       ├── components/
│       └── lib/       # API client, types
├── backend/           # Express API
│   └── src/
│       ├── config/
│       ├── middleware/ # auth, errorHandler, validate
│       ├── models/    # User, Task
│       └── routes/api/v1/ # auth, me, tasks
└── README.md
```

## How to run (step by step)

1. **Start MongoDB**  
   Make sure MongoDB is running on your machine (e.g. `mongodb://localhost:27017`).

2. **Backend — first time**
   - Open a terminal.
   - `cd auth-dashboard-app/backend`
   - Copy env: `copy .env.example .env` (Windows) or `cp .env.example .env` (Mac/Linux).
   - Edit `.env`: set `MONGODB_URI` (e.g. `mongodb://localhost:27017/auth-dashboard`) and `JWT_SECRET` (any long random string).
   - Run: `npm install`
   - (Optional) Seed demo users: `npm run seed`
   - Run: `npm run dev`  
   - You should see: `Server running on port 5000` and `MongoDB connected`.

3. **Frontend — first time**
   - Open a **new** terminal.
   - `cd auth-dashboard-app/frontend`
   - Copy env: `copy .env.local.example .env.local` (Windows) or `cp .env.local.example .env.local` (Mac/Linux).
   - Edit `.env.local`: set `NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1`
   - Run: `npm install`
   - Run: `npm run dev`
   - You should see: `Ready on http://localhost:3000`.

4. **Use the app**
   - In the browser open: **http://localhost:3000**
   - Sign up (new account) or log in (e.g. `demo@example.com` / `demo123` if you ran seed).
   - After login you’ll be on the **Dashboard** (profile summary, link to Tasks and Profile).
   - **Profile:** view/edit name and email.
   - **Tasks:** list (search + filter by status), create, view, edit, delete tasks.
   - **Logout:** use the Logout button in the top-right.

5. **Next times**  
   - Terminal 1: `cd backend` → `npm run dev`  
   - Terminal 2: `cd frontend` → `npm run dev`  
   - Open http://localhost:3000.

---

## Setup (reference)

### 1. Environment variables

**Backend** (`backend/.env` — create from example):

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

- `PORT=5000`
- `MONGODB_URI=mongodb://localhost:27017/auth-dashboard` (or your MongoDB connection string)
- `JWT_SECRET=<a-long-random-secret>`
- Optional: `FRONTEND_ORIGIN=http://localhost:3000` for CORS

**Frontend** (`frontend/.env.local`):

```bash
cd frontend
cp .env.local.example .env.local
```

Set:

- `NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1`

### 2. Database

- Install and run **MongoDB** locally, or use MongoDB Atlas and set `MONGODB_URI` in `backend/.env`.
- Seed demo user and tasks (optional):

```bash
cd backend
npm install
npm run seed
```

This creates:

- `demo@example.com` / `demo123`
- `alex@example.com` / `alex123`
- `maria@example.com` / `maria123`
- A few sample tasks.

### 3. Run backend

```bash
cd backend
npm install
npm run dev
```

API base: `http://localhost:5000`. Routes under `/api/v1/`.

### 4. Run frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo credentials (after seed)

| Email             | Password |
|-------------------|----------|
| demo@example.com  | demo123  |
| alex@example.com  | alex123  |
| maria@example.com | maria123 |

You can also sign up a new account from the UI.

## API overview

- **Auth:** `POST /api/v1/auth/signup`, `POST /api/v1/auth/login`
- **Profile:** `GET /api/v1/me`, `PUT /api/v1/me` (Bearer token required)
- **Tasks:** `GET/POST /api/v1/tasks`, `GET/PUT/DELETE /api/v1/tasks/:id` (Bearer token required)  
  - List supports query params: `?status=todo|in_progress|done` and `?search=...`

See **Postman collection** (`backend/postman_collection.json`) or **OpenAPI** (`backend/openapi.yaml`) for full request/response details.

## How to run (summary)

1. Start MongoDB.
2. `backend`: copy `.env.example` → `.env`, then `npm install` and `npm run dev`.
3. (Optional) `npm run seed` in `backend` for demo user.
4. `frontend`: copy `.env.local.example` → `.env.local`, then `npm install` and `npm run dev`.
5. Open http://localhost:3000, log in (or sign up), use Dashboard and Tasks.

---

## Scaling this for production (short note)

- **Deployment:** Run backend and frontend on separate services (e.g. backend on a Node host or serverless, frontend on Vercel/Netlify). Use env-based config and secrets (no `.env` in repo).
- **CORS:** Restrict `FRONTEND_ORIGIN` to the real frontend domain(s). Avoid `*` in production.
- **DB:** Use a managed MongoDB (e.g. Atlas) with indexes (e.g. on `userId` + `createdAt` / `status` for tasks). Enable backups and monitoring.
- **Caching:** Add Redis (or similar) for session/rate-limit or hot read paths if needed.
- **Security:** Keep JWT secret strong and rotated; consider refresh tokens and short-lived access tokens. Add rate limiting and request validation on all public endpoints.
- **Observability:** Centralized logging and error tracking (e.g. structured logs, Sentry) and health checks for API and DB.
