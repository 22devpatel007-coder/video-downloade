MediaFlow Build Plan

Phase 1 — Folder & File Structure
Create the full skeleton (empty/stub files) for frontend/ and backend/ per STRUCTURE.md — no logic yet, just the tree + placeholder files.

Phase 2 — Environment Setup
package.json (root, frontend, backend), Vite config, Tailwind config, ESLint/Prettier, .env.example, backend server bootstrap (Fastify/Express) with /health route working end-to-end.

Phase 3 — Backend Core
Config, middleware (error handler, rate limiter), validators (URL), /detect endpoint.

Phase 4 — Download Engine
yt-dlp + FFmpeg integration, /media/info and /media/download services.

Phase 5 — Frontend UI
Layout, theme system (light/dark/system), core components (Input, Card, Quality Selector, Buttons) with placeholder data.

Phase 6 — Frontend-Backend Integration
Axios/TanStack Query wiring, real download flow end-to-end.

Phase 7 — Error Handling & Edge Cases
All FR-6 error states, retry UX.

Phase 8 — Polish & Testing
Responsive check, accessibility check, cross-browser.

Phase 9 — Deployment
Vercel (frontend) + Railway/Render (backend), env vars, HTTPS check.