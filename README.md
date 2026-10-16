# TempoForge — Next Edition

**A polished, front-end productivity workspace built with HTML, CSS, and vanilla JavaScript**, with an optional Three.js hero scene.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For the animated 3D hero, allow an internet connection so the Three.js library can load from its CDN. If it cannot load, the CSS hero artwork remains visible.

No npm, framework, backend, or build step is required for this learning demo.

## Demo access

- **Admin demo:** `admin@tempoforge.demo`
- **Password:** `Admin123!`
- Or use **Create account** to make a local member account.

The admin demo login is intentionally public so reviewers can explore the admin interface. Never reuse this password or enter sensitive information.

## Included

- Sign-in and registration screens with local demo accounts
- Role-aware navigation: member profile and admin console
- Profile page with appearance preferences and sign out
- Overview, My Tasks, Focus Room, Insights, Profile, and Admin Console views
- Task creation, completion, deletion, priority, due dates, filters, and sorting
- Focus timer with pause/resume/reset, focus and break presets, and task intention
- Local analytics and seven-day activity chart
- Light/dark theme toggle, responsive layouts, keyboard shortcut (`Ctrl/Cmd + K`)
- Optional animated Three.js wireframe, particles, and soft lighting
- User-specific local task/session storage in the current browser

## Important security boundary

This is an **educational front-end prototype, not production authentication**. Accounts, sessions, and workspace data live in browser `localStorage`. Client-side role checks can be changed by a user and do not protect real data. Password digests in this demo are not a substitute for server-side password hashing. The admin directory only shows metadata stored in this browser; it is not a real multi-user administration system.

Before using real accounts or deploying a real product, add a backend and database, server-side password hashing (such as Argon2id or bcrypt), secure session cookies, server-enforced authorization, rate limiting, password reset, validation, audit logging, and tests. Do not store sensitive information in this demo.

## File map

- `index.html` — semantic page structure and views
- `css/style.css` — design system, responsive layout, controls, and animations
- `js/auth.js` — demo sign-in/register, profile session, role-aware UI
- `js/storage.js` — user-scoped local browser storage
- `js/tasks.js` — task CRUD, sorting, filtering, rendering
- `js/timer.js` — focus timer and session recording
- `js/analytics.js` — dashboard metrics and chart
- `js/admin.js` — demo admin metrics and local account directory
- `js/scene.js` — optional Three.js visual scene
- `js/app.js` — navigation, modal, appearance, and application events
