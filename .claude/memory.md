---
name: project_template
description: Wails v2 admin template project with Go/GORM/SQLite backend, React/Vite/shadcn frontend
type: project
---

This is a Wails v2 project template at /Users/kx/Code/go/wails-template.

**Stack:**
- Backend: Go 1.24, Wails v2, GORM, SQLite (singleton settings table)
- Frontend: React 18, Vite 6, TypeScript, Tailwind CSS v3, shadcn/ui, React Router v6

**Key architecture:**
- Left sidebar nav (Dashboard + Settings routes) using `react-router-dom` v6
- Right main content area with `<Outlet />`
- Theme provider defaults to `system`, stores preference in localStorage via `ui-theme` key
- Settings page loads/edits a singleton record from Go backend via `window.go.main.App.*` bindings
- shadcn/ui components in `frontend/src/components/ui/` (button, card, input, label, select, switch, separator, badge, textarea)

**To run:**
1. `wails dev` — starts the dev server with hot reload
2. `wails build` — production build
