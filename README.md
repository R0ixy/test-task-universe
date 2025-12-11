## Start the project

### Install packages
```bash
bun install
```

Run the development server:

```bash
bun dev
```

App runs at: [http://localhost:3000](http://localhost:3000)

---

## Tech Stack
- **Next.js 16 (App Router)**
- **React + TypeScript**
- **Tailwind CSS**
- **TanStack Query** for server-state management
- **React Hook Form** for forms
- **Radix UI** for modals and dropdowns
- **JSON file used as a simple server-side database**

---

## Architecture Overview

### Next.js App Router + Server Components

- Initial tasks are fetched on the server (SSR)
- The client hydrates and continues using TanStack Query for caching and mutations

---

### TanStack Query for global state

Chosen because the main state is server-driven (tasks). It provides:

- request caching
- mutations with automatic cache updates
- automatic background refetching

---

### API Routes for backend logic

Endpoints:

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

Data is persisted in a JSON file, which can be easily replaced with a real database

---

### Radix UI for modals and inputs

- One global modal component that renders different screens (create/edit task)
- Custom **Select** and **Multi-Select** components built using Radix Popover

---

### Future improvements
- Real database for data storage
- Authentication
- Validation on backend
- Zod or other solution for better validation on client
- Drag-and-drop for tasks
- Better Tailwind & ESLint setup