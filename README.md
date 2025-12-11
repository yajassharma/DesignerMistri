<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# App Quickstart & Deployment

This is a Vite + React + TypeScript SPA. Use the steps below to run locally and deploy.

## Run Locally

- Prerequisites: Node.js 18+ (recommended: 20)
- Install: `npm ci` (or `npm install`)
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

Environment variables: use `VITE_` prefix (e.g., `VITE_API_URL`) and place them in `.env.local` or `.env.production`.

## Deploy

See `docs/DEPLOYMENT.md` for full guides covering:
- Docker + Nginx
- Vercel
- Netlify
- GitHub Actions CI and optional Pages deploy
- Nginx server configuration

### Docker (quick)
```sh
docker build -t app-spa:latest .
docker run -p 8080:80 app-spa:latest
```
Open `http://localhost:8080`.
