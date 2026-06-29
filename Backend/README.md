# Task Management System — Backend

A RESTful API for a **Task Management System (Team Workflow App)** built with
**Express.js + MongoDB (Mongoose)**, using JWT authentication and role-based
access control (Admin / User).

This is the **backend** half of the project. The React (Vite + TypeScript)
frontend lives in a sibling folder.

---

## ✨ Features

- **Authentication** — Register, Login (JWT), Change password, Get profile
- **Role-Based Access Control** — `admin` and `user` roles
  - Everyone registers as `user` by default (no self-promotion)
  - Only an **Admin** can promote/demote users
  - A first **seed admin** is auto-created and forced to change credentials
- **Task CRUD** — Create, list, view, update, delete tasks
- **Access rules**
  - Admin sees **all** tasks
  - Users see only tasks they **created** or are **assigned to**
- **Search & filtering** — by title, status, priority, assignee + pagination
- **Clean layered architecture** — routes → middleware → controller → service → model
- **Consistent responses** + centralized error handling + input validation

---

## 🧱 Tech Stack

| Layer        | Choice                          |
| ------------ | ------------------------------- |
| Runtime      | Node.js                         |
| Framework    | Express.js                      |
| Database     | MongoDB + Mongoose              |
| Auth         | JWT (`jsonwebtoken`) + `bcryptjs` |
| Validation   | `express-validator`             |
| Logging      | `morgan`                        |

---

## 📁 Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/              # Thin HTTP adapters
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── task.controller.js
│   ├── routes/                   # URL wiring
│   │   ├── index.js
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── task.routes.js
│   ├── models/                   # Mongoose schemas
│   │   ├── user.model.js
│   │   └── task.model.js
│   ├── middleware/
│   │   ├── auth.middleware.js    # JWT verification
│   │   ├── role.middleware.js    # Role guard
│   │   ├── validate.middleware.js
│   │   └── error.middleware.js   # 404 + central error handler
│   ├── services/                 # Business logic (the brain)
│   │   ├── auth.service.js
│   │   ├── user.service.js
│   │   └── task.service.js
│   ├── validators/               # express-validator rule sets
│   │   ├── auth.validator.js
│   │   ├── user.validator.js
│   │   └── task.validator.js
│   ├── utils/
│   │   ├── enums.js              # Roles, statuses, priorities
│   │   ├── messages.js          # All response messages
│   │   ├── ApiError.js          # Custom error class
│   │   ├── ApiResponse.js       # Standard success envelope
│   │   ├── asyncHandler.js      # try/catch wrapper
│   │   └── seedAdmin.js         # First-admin bootstrap
│   └── app.js                    # Express app setup
├── server.js                     # Entry point
├── .env.example
├── .gitignore
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+ (tested on v24)
- MongoDB — either:
  - **Local**: install MongoDB Community Server, or
  - **Atlas**: a free cloud cluster (recommended for deployment)

### 2. Install

```bash
cd Backend
npm install
```

### 3. Configure environment

```bash
cp .env.example .env      # then edit .env
```

| Variable              | Description                              |
| --------------------- | ---------------------------------------- |
| `PORT`                | Server port (default 5000)               |
| `NODE_ENV`            | `development` / `production`             |
| `CLIENT_URL`          | Allowed frontend origin(s), comma-sep    |
| `MONGO_URI`           | MongoDB connection string                |
| `JWT_SECRET`          | Long random secret for signing tokens    |
| `JWT_EXPIRES_IN`      | Token lifetime (e.g. `7d`)               |
| `SEED_ADMIN_NAME`     | Name for the auto-created first admin     |
| `SEED_ADMIN_EMAIL`    | Email for the auto-created first admin    |
| `SEED_ADMIN_PASSWORD` | Password for the auto-created first admin |

### 4. Run

```bash
npm run dev     # development (nodemon, auto-reload)
npm start       # production
```

On first start with an empty database you'll see the seed admin printed in
the console. **Log in and change those credentials immediately.**

Health check: `GET http://localhost:5000/api/health`

---

## 🔑 The First-Admin Flow

1. DB starts empty → server seeds one admin from `SEED_ADMIN_*` with
   `mustChangePassword: true`.
2. Admin logs in (`POST /api/auth/login`). The returned user has
   `mustChangePassword: true`.
3. Frontend forces the admin to:
   - `PATCH /api/auth/profile` → set real name/email
   - `PATCH /api/auth/change-password` → set a real password (clears the flag)
4. Admin can now promote users via `PATCH /api/users/:id/role`.

New users always register as `user` and cannot change their own role.

---

## 📡 API Reference

Base URL: `/api`

All protected routes require: `Authorization: Bearer <token>`

### Auth — `/api/auth`

| Method | Endpoint           | Access  | Description                       |
| ------ | ------------------ | ------- | --------------------------------- |
| POST   | `/register`        | Public  | Register (always role `user`)     |
| POST   | `/login`           | Public  | Login, returns `{ user, token }`  |
| GET    | `/me`              | Auth    | Get current user profile          |
| PATCH  | `/profile`         | Auth    | Update own name/email             |
| PATCH  | `/change-password` | Auth    | Change own password               |

### Users — `/api/users` (Admin only)

| Method | Endpoint       | Description                         |
| ------ | -------------- | ----------------------------------- |
| GET    | `/`            | List users (`?search=&role=&page=&limit=`) |
| PATCH  | `/:id/role`    | Change a user's role                |
| PATCH  | `/:id/status`  | Enable/disable a user (`isActive`)  |

### Tasks — `/api/tasks` (Auth)

| Method | Endpoint  | Description                              |
| ------ | --------- | ---------------------------------------- |
| POST   | `/`       | Create a task                            |
| GET    | `/`       | List tasks (scoped by role) + filters    |
| GET    | `/:id`    | Get one task                             |
| PATCH  | `/:id`    | Update a task                            |
| DELETE | `/:id`    | Delete a task (creator/admin only)       |

**Task list query params:** `search`, `status`, `priority`, `assignedTo`,
`page`, `limit`, `sort` (e.g. `-createdAt`).

### Example requests

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@x.com","password":"secret123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@x.com","password":"secret123"}'

# Create a task (use the token from login)
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Build login page","priority":"High","dueDate":"2026-07-15"}'
```

### Response shape

Success:
```json
{ "success": true, "message": "...", "data": { } }
```

Error:
```json
{ "success": false, "message": "...", "errors": [ { "field": "...", "message": "..." } ] }
```

---

## 📦 Enums

- **Roles:** `admin`, `user`
- **Task status:** `Open`, `In Progress`, `Testing`, `Done`
- **Task priority:** `Low`, `Medium`, `High`

---

## ☁️ Deployment Notes

- Use **MongoDB Atlas** for the database.
- Deploy the API to **Render**, **Railway**, or **AWS** (Vercel/Netlify are
  best for the frontend, not a long-running Express server).
- Set all `.env` variables in the platform's dashboard.
- Set `CLIENT_URL` to your deployed frontend URL for CORS.

---

## 🧭 Architecture Principle

> Controllers stay thin. Business logic lives in services. Models only know
> about data. Utils hold shared constants/helpers. This separation keeps the
> code testable, readable, and easy to extend.
