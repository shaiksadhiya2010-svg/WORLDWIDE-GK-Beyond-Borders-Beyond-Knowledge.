
# WORLDWISE – GK Challenge

Standalone quiz app (Vite + vanilla JavaScript modules). No backend, no API keys needed.

## Run locally
1. Install Node.js 18+ from nodejs.org
2. In this folder: `npm install` then `npm run dev`
3. Open the address shown (usually http://localhost:5173)

## Build
`npm run build` creates the `dist/` folder.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repository.
3. Framework preset: **Vite** (build command `npm run build`, output `dist`). Click Deploy.
Or with the CLI: `npm i -g vercel` then `vercel`.

## Environment variables
None are required now. When you add a live news API, keep its key in Vercel
(Project → Settings → Environment Variables) and call it only from a serverless
function in an `api/` folder, never from `src/`.

## Files
- `src/data.js` – categories, question bank, modes, badges. Append new questions at the END of RAW.
- `src/main.js` – quiz engine, scoring, XP, streaks, views.
- `src/styles.css` – theme (light/dark) and layout.

## Status
Done: all 10 modes, answer feedback, scoring, XP/levels/streaks/badges, bookmarks, mistakes, revision, daily question, facts, dark mode, local storage.
Pending: React version, accounts and database, online leaderboard, live Current Affairs, source links and verification dates per question, larger question bank.