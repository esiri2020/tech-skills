# Checkmate ✓

> A gorgeous, focused to-do app built with React, Tailwind CSS, and Supabase.

---

## ⚙️ Setup

### 1. Prerequisites

- [Node.js](https://nodejs.org) v18+
- A [Supabase](https://supabase.com) account (free tier works great)

### 2. Create the database

1. Log in to [supabase.com](https://supabase.com) and create a new project
2. Go to **SQL Editor** → paste the contents of [`supabase/schema.sql`](./supabase/schema.sql) → **Run**

### 3. Add environment variables

```bash
cp .env.example .env
```

Fill in your values from Supabase → **Project Settings → API**:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Install dependencies

```bash
npm install
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Project Structure

```
src/
├── copy.ts              # All user-facing strings (Agent 1: Copy)
├── types.ts             # Shared TypeScript types
├── lib/
│   └── supabase.ts      # Supabase client
├── hooks/
│   ├── useAuth.ts       # Auth hook (Agent 2: Features)
│   └── useTasks.ts      # Task CRUD + filters hook
├── components/
│   ├── AuthForm.tsx     # Login / sign-up form (Agent 3: Design)
│   ├── AddTaskForm.tsx  # New task input
│   ├── FilterBar.tsx    # View + priority filters
│   ├── TaskItem.tsx     # Single task row (drag-and-drop)
│   ├── TaskList.tsx     # Sortable list container
│   └── TaskDashboard.tsx# Authenticated main view
└── App.tsx              # Root — auth state routing
supabase/
└── schema.sql           # Database schema + RLS policies
```

---

## ✨ Features

- 🔐 **Auth** — Email/password sign in & sign up with Supabase
- ✅ **Task CRUD** — Create, complete, and delete tasks
- 🎯 **Priority levels** — Low / Medium / High with color coding
- 📅 **Due dates** — Overdue detection and smart labels (Today / Tomorrow)
- 🔍 **Filtering** — All / Active / Completed + by priority
- 🖱️ **Drag and drop** — Reorder tasks with keyboard support
- 📡 **Real-time** — Tasks sync across tabs via Supabase Realtime
- 🌑 **Dark mode** — Glassmorphism design, always dark
- 📱 **Responsive** — Mobile-first layout
