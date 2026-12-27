# 💬 Chat Widget — Front-End Documentation

Welcome to **Chat Widget** — a customer support platform for real-time conversations, team collaboration, and customizable website chat widgets.

This guide introduces the application, its technologies, and how to run it locally.

---

## 🌟 About the Project

- 🔐 Account registration, sign-in, password recovery, and profile settings
- 🏢 Multiple workspaces with owner, administrator, and agent permissions
- 💬 Real-time support conversations, message history, read receipts, and typing indicators
- 👥 Employee management, invitations, and ownership transfer
- 🕒 Workspace and employee working hours
- 📊 Personal and workspace dashboards, reports, and analytics
- 🎨 Customizable chat widgets with live preview and website installation code
- 🔄 Infinite scroll pagination and workspace search
- 🌓 Light and dark themes with customizable accent colors

---

## 🧩 Technologies Used

1. TypeScript and React
2. Next.js (App Router, Cache Components)
3. Tailwind CSS
4. TanStack Query
5. Axios
6. Socket.IO Client
7. Jotai
8. React Hook Form and Zod
9. Jose and js-cookie
10. Day.js
11. ApexCharts and React ApexCharts
12. Lucide React, Sonner, classnames, and tailwind-merge

---

# 🛠 Installation & Setup Instructions

## 📌 Prerequisites

- Node.js (a supported LTS release, 22 or newer)
- Yarn
- A running Chat Widget back-end server

Check your versions:

```bash
node -v
yarn -v
```

## 🚀 Setup Steps

### Step 1 — Get the project

Clone or download the front-end repository and open its root directory (`front-end` in the combined workspace).

### Step 2 — Start the back-end

Follow the back-end README to configure PostgreSQL, Redis, SMTP, and the API server.

The default API address is `http://localhost:3000`. The front-end uses port `3001` to avoid a conflict with the API.

### Step 3 — Install dependencies

```bash
yarn install
```

### Step 4 — Configure environment variables

Copy `.env.example` to `.env` in the project root. The following variables are required:

| Variable | Description |
| --- | --- |
| `NODE_ENV` | Application environment |
| `NEXT_PUBLIC_API_URL` | Back-end base URL, also used for Socket.IO |
| `JWT_ACCESS_SECRET` | Server-side access token verification secret |
| `JWT_REFRESH_SECRET` | Server-side refresh token verification secret |

Use the same JWT secret values as the back-end. Keep them private; never prefix them with `NEXT_PUBLIC_` or commit your `.env` file.

### Step 5 — Run the development server

```bash
yarn dev --port 3001
```

Open [http://localhost:3001](http://localhost:3001).

---

## ⚙️ Production Build

```bash
yarn build
yarn start --port 3001
```

---

## 📁 Project Structure

| Directory | Purpose |
| --- | --- |
| `src/app` | Application routes, layouts, and page-specific components |
| `src/components` | Shared UI components, elements, and layouts |
| `src/api`, `src/services` | HTTP requests and real-time connections |
| `src/hooks`, `src/stores`, `src/providers` | Shared hooks, state, and providers |
| `src/config`, `src/constants`, `src/types`, `src/utils` | Shared configuration and utilities |
| `src/schemas` | Shared validation schemas |
| `src/server-actions` | Server-side actions and authentication helpers |
| `public` | Static assets and embeddable widget script |
