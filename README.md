# Task-Mangment-App

A full-stack team task management application with a Kanban board, list view, role-based access, and authentication.

## Tech Stack

- **Frontend:** React + TypeScript, Vite, Ant Design, Tailwind CSS, Redux Toolkit, React Query
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth

## Project Structure

```
TaskManger_Assinment/
├── Backend/     # Express + MongoDB REST API
└── Frontend/    # React + Vite SPA
```

## Getting Started

### Backend

```bash
cd Backend
npm install
cp .env.example .env   # fill in your values (Mongo URI, JWT secret, etc.)
npm run dev
```

### Frontend

```bash
cd Frontend
npm install
cp .env.example .env   # set VITE_API_BASE_URL
npm run dev
```

## Features

- Email/password authentication with JWT
- Kanban board with drag-and-drop status changes
- Infinite-scroll list view with filters and search
- Task detail view with priority, due date, assignee, and audit info
- Admin team management and role-based permissions
- Forced credential change for the default admin account
