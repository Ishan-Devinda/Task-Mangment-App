# Task Management System — Frontend

The React frontend for the **Task Management System (Team Workflow App)**.
It talks to the Express + MongoDB backend (sibling `Backend/` folder).

Built with a modern, professional stack and a clean, layered structure.

---

## ✨ Features

- **Auth** — Sign in / Sign up, JWT session, auto-logout on 401
- **First-admin flow** — the seeded admin is forced through a
  "secure your account" screen before using the app
- **Role-based UI**
  - Admin sees the **Team** page (manage roles + enable/disable accounts)
  - Users only see/act on tasks they created or are assigned to
- **Tasks**
  - **Kanban board** with **drag-and-drop** between columns
    (Open → In Progress → Testing → Done) — dropping changes the status
  - **List view** with **infinite scroll** (React Query `useInfiniteQuery`)
  - **Create / Edit** in a modal, **Detail** modal with inline status change
    and a three-dot menu (edit / delete)
  - **Search & filter** by title, status, priority
- **Polish** — responsive layout, Ant Design components + Tailwind utilities,
  toasts, loading & empty states, overdue highlighting

---

## 🧱 Tech Stack

| Concern           | Choice                                  |
| ----------------- | --------------------------------------- |
| Framework         | React 18 + Vite                         |
| Language          | TypeScript                              |
| UI components     | Ant Design v5                           |
| Styling           | Tailwind CSS (utilities) + AntD theme   |
| Global state      | Redux Toolkit (auth/session)            |
| Server state      | TanStack React Query (fetch/cache/infinite) |
| Drag & drop       | @hello-pangea/dnd                       |
| HTTP              | Axios (with interceptors)               |
| Dates             | Day.js                                  |

> **State split:** Redux holds the **session** (token + current user).
> React Query owns all **server data** (tasks, users) — caching, refetching,
> mutations and infinite scroll. This is the modern, clean separation.

---

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── api/
│   │   ├── axiosInstance.ts      # axios + auth/401 interceptors
│   │   └── endpoints.ts          # all API paths
│   ├── services/                 # thin API call functions
│   │   ├── authApi.ts
│   │   ├── userApi.ts
│   │   └── taskApi.ts
│   ├── hooks/                    # React Query hooks + useAuth
│   │   ├── useAuth.ts
│   │   ├── useTasks.ts           # kanban / infinite list / mutations
│   │   ├── useUsers.ts
│   │   └── queryKeys.ts
│   ├── redux/                    # Redux Toolkit store + auth slice
│   │   ├── store.ts
│   │   ├── hooks.ts              # typed useAppDispatch/useAppSelector
│   │   └── authSlice.ts
│   ├── routes/
│   │   ├── RouterSet.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/
│   │   ├── auth/                 # Login, SignUp, AuthLayout, ChangeCredentials
│   │   ├── tasks/TasksPage.tsx
│   │   ├── admin/UsersPage.tsx
│   │   └── profile/ProfilePage.tsx
│   ├── components/
│   │   ├── layout/MainLayout.tsx # sidebar + header (responsive)
│   │   └── tasks/                # KanbanBoard, TaskListView, TaskCard,
│   │                             # TaskFormModal, TaskDetailModal, filters, tags
│   ├── types/index.ts            # shared TS types
│   ├── utils/                    # constants(enums), helpers, permissions, storage
│   ├── lib/queryClient.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+
- The **backend** running (default `http://localhost:5000`)

### 2. Install
```bash
cd Frontend
npm install
```

### 3. Configure
```bash
cp .env.example .env
```
| Variable             | Description                  | Default                       |
| -------------------- | ---------------------------- | ----------------------------- |
| `VITE_API_BASE_URL`  | Backend API base URL         | `http://localhost:5000/api`   |

### 4. Run
```bash
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

---

## 🔑 Using the App

1. Start the backend — it seeds a first admin (see backend console).
2. Open the app → **Sign in** with the seed admin credentials.
3. You're sent to **"Secure your account"** — set a real name, email and
   password. (This is the `mustChangePassword` flow.)
4. As **admin** you can:
   - Create tasks and **assign them to any team member**
   - Open **Team** to promote users to admin or disable accounts
   - See **all** tasks
5. Regular users register from **Sign up**, see only their tasks, and can
   create tasks assigned to themselves.

### Interactions
- **Drag** a card between Kanban columns to change its status.
- Click a card/row to open the **detail modal** (change status inline; use the
  **⋮ menu** to edit or delete).
- Toggle **Board / List** in the toolbar. The list view loads more on scroll.

---

## ☁️ Deployment

- Deploy to **Vercel** or **Netlify** (static SPA).
- Set `VITE_API_BASE_URL` to your deployed backend URL.
- SPA routing: ensure a catch-all rewrite to `/index.html`
  (Vercel does this automatically; for Netlify add a `_redirects` with
  `/* /index.html 200`).

---

## 📝 Notes

- Tailwind's preflight is disabled so it doesn't conflict with Ant Design's
  base styles; minimal resets live in `src/index.css`.
- The production bundle is large because Ant Design ships many components —
  acceptable here; could be reduced later with route-level code-splitting.
