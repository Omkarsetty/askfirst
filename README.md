# Clary Care Tasks

A mini clinical task workflow manager built as a React Engineer interview task.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Redux Toolkit** for state management
- **redux-persist** for localStorage persistence

## Features

- Add tasks with title and priority (Low / Medium / High)
- Title-required validation
- Task list showing title, priority, status, and created time
- Toggle task status between pending and done
- Filter tasks by All / Pending / Done
- Tasks persist across page refreshes via localStorage
- Responsive 3-column desktop layout, stacked on mobile
- Clinical dashboard aesthetic

## Redux Toolkit

The app uses a single `taskSlice` containing:
- `tasks` array holding all task objects
- `filter` for the active view (All / Pending / Done)
- Actions: `addTask`, `toggleTaskStatus`, `setFilter`, `clearCompleted`

Selectors derive stats (total, pending, done, high-priority) directly from the tasks array.

## Persistence

`redux-persist` wraps the task reducer and syncs state to `localStorage` under the key `clary-care-tasks`. `PersistGate` delays rendering until rehydration completes, avoiding Next.js hydration mismatches.

## Component Breakdown

| Component | Role |
|-----------|------|
| Header | App name, subtitle, "Saved locally" pill |
| TaskForm | Title input, priority select, validation, add button |
| TaskStats | Summary cards (Total, Pending, Done, High Priority) |
| FilterTabs | Segmented control for filter state |
| TaskBoard | Renders filtered list or empty state |
| TaskCard | Individual task with priority/status badges and toggle |
| InterviewProof | Badges showing demonstrated skills |
| ArchitectureNotes | Explanation of each component's purpose |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects Next.js – click **Deploy**.
4. Done. No environment variables needed.

## Final Checklist

- [x] Add task works
- [x] Empty title validation works
- [x] Priority selection works
- [x] Toggle pending/done works
- [x] Filters work
- [x] Data persists after refresh
- [x] Redux Toolkit is used
- [x] localStorage persistence works
- [x] Responsive design works
- [x] Component explanation included
