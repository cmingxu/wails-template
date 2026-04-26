# Wails Admin Template

A minimal bootstrap project for building desktop applications with Wails v2.

## Stack

| Layer | Tech |
|-------|------|
| Backend | Go, GORM, SQLite |
| Frontend | React 18, TypeScript, Vite |
| UI | Tailwind CSS v3, shadcn/ui |
| Routing | React Router v6 |

## Quick Start

```bash
# Make sure `wails` is on your PATH
export PATH=$PATH:$HOME/go/bin

# Dev mode (hot reload)
wails dev

# Production build
wails build
```

## Project Structure

```
├── main.go                    # Wails app entry, embeds frontend/dist
├── app.go                     # App struct — bound Go methods available to frontend
├── wails.json                 # Wails CLI configuration
├── database/
│   └── database.go            # SQLite init, auto-migrate, seed defaults
├── models/
│   └── settings.go            # Singleton settings table (ID always 1)
│
├── frontend/
│   ├── src/
│   │   ├── main.tsx           # React DOM root with BrowserRouter + ThemeProvider
│   │   ├── App.tsx            # Route definitions (/, /settings)
│   │   ├── index.css          # shadcn CSS variables + Tailwind directives
│   │   ├── lib/
│   │   │   ├── utils.ts       # cn() helper (clsx + tailwind-merge)
│   │   │   └── wails.ts       # Go backend bridge — typed wrappers around window.go
│   │   ├── components/
│   │   │   ├── theme-provider.tsx  # Theme context (default: system)
│   │   │   ├── theme-toggle.tsx    # Dark/light toggle button
│   │   │   ├── sidebar.tsx         # Left sidebar navigation
│   │   │   └── ui/                 # shadcn/ui primitives (9 components)
│   │   ├── layouts/
│   │   │   └── admin-layout.tsx    # Sidebar + Outlet (content area)
│   │   └── pages/
│   │       ├── dashboard.tsx       # Stats cards + recent activity
│   │       └── settings.tsx        # Settings form (reads/writes via Go backend)
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
```

## How It Works

### Backend → Frontend Bridge

Go methods on the `App` struct are bound by Wails and exposed to the frontend as `window.go.main.App.*`. The frontend calls them through typed wrappers in `lib/wails.ts`:

```ts
import { getSettings, updateSettings } from "@/lib/wails";

const settings = await getSettings();         // gets singleton from SQLite
await updateSettings({ ... });                // saves back to SQLite
```

### Settings (Singleton)

The `settings` table holds exactly one record (ID = 1). It's auto-seeded with defaults on first launch. Fields: `site_name`, `site_description`, `theme`, `language`, `items_per_page`, `footer_text`.

### Theme

- Defaults to the OS-level `prefers-color-scheme` preference
- Can be overridden to `light` or `dark` 
- Choice is persisted in localStorage (`ui-theme` key)
- The `<html>` element gets a `.dark` class, which drives Tailwind's dark mode

## Using As a Template

To copy this as a starting point for a new project:

```bash
# Clone or copy the directory
cp -r wails-template my-new-app
cd my-new-app

# Rename if needed
rm -rf .claude

# Run
wails dev
```

## Prerequisites

- Go 1.24+
- Node.js 22+
- Wails CLI: `go install github.com/wailsapp/wails/v2/cmd/wails@latest`
