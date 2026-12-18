# AI Skill School — Chapter 0A: Dev Starter

A tiny front-end project for practising the developer environment: terminal, Node.js, npm, package.json, localhost and DevTools.

Open this folder in VS Code → Terminal → New Terminal (PowerShell: type `npm.cmd`, not `npm`).

| Command | What it does |
|---|---|
| `npm.cmd run check` | Checks Node.js, npm and the installed package (fails until you install) |
| `npm.cmd install` | Installs the one dependency (picocolors) into `node_modules` |
| `npm.cmd run dev` | Starts the dev server at http://localhost:5173 (stop: Ctrl + C) |
| `npm.cmd test` | Runs 4 tests → pass 4, fail 0 |

Edit `public/app.js`, save, refresh the browser. Never edit or share `node_modules`.
Works with Node 18 or newer. No Vite, nothing native: it runs on locked-down Windows laptops too.

## Chapter 0B (Git)

`.gitignore` keeps `node_modules/` and `.env` out of Git. Copy `.env.example` to `.env` for local values: never commit `.env`.
One test checks that `public/app.js` has no merge-conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
