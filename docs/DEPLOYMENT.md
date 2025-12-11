# Deployment Guide

This app is a Vite + React + TypeScript single-page application (SPA). The `build` output is generated in `dist/` and can be served by any static host with proper SPA fallback to `index.html`.

## Prerequisites
- Node.js 18+ (recommended: 20)
- npm, yarn, or pnpm
- For Docker: Docker Engine 24+
- Optional accounts: Vercel, Netlify, GitHub (for Pages/Actions), a container registry (GHCR/Docker Hub)

## Local Build and Preview
```sh
npm ci
npm run build
npm run preview
```
`npm run preview` uses Vite's preview server. Ensure SPA routes work; it falls back to `index.html`.

## Docker (Production)
A production-ready Docker image is provided using Nginx.

Build locally:
```sh
docker build -t app-spa:latest .
```
Run:
```sh
docker run -p 8080:80 app-spa:latest
```
Open `http://localhost:8080`.

Notes:
- SPA fallback is configured in `nginx.conf` via `try_files $uri $uri/ /index.html;`.
- Add environment variables during build (e.g., `VITE_` prefixed) or mount a config file if needed.

## GitHub Actions (CI + Docker Publish)
- CI workflow: `.github/workflows/ci.yml` installs, builds, and uploads the `dist` artifact.
- Docker publish: `.github/workflows/docker-publish.yml` builds and pushes to GHCR.

To use GHCR:
1. Ensure the repo is public or grant package read permissions.
2. Create environment or repository permissions for `GITHUB_TOKEN` (default works for GHCR).
3. After a push to `main`, the image is available as `ghcr.io/<owner>/<repo>:<tag>`.

## Vercel
Configuration: `vercel.json`.

Deploy steps:
- Import the repo in Vercel.
- Framework: Vite (auto detected).
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Rewrites configured to SPA fallback.

## Netlify
Configuration: `netlify.toml`.

Deploy steps:
- New site from Git: select repo.
- Build Command: `npm run build`.
- Publish Directory: `dist`.
- Redirects set for SPA fallback.

## GitHub Pages (Static)
For GitHub Pages, you can deploy `dist/`.

A simple approach:
1. Enable Pages for the repo from `Settings -> Pages` using GitHub Actions.
2. Add a deploy workflow:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci && npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```
3. If the site is under a subpath, set Vite's `base` in `vite.config.ts` or via `VITE_BASE` env.

## Nginx (Bare Metal/VM)
Use the contents of `dist/` and the `nginx.conf` example.

- Copy `dist/` to `/var/www/app`.
- Update an Nginx server block:
```nginx
server {
  listen 80;
  server_name your.domain;
  root /var/www/app;
  index index.html;
  location / { try_files $uri $uri/ /index.html; }
}
```
- Reload Nginx: `sudo nginx -s reload`.

## Environment Variables
- Use `VITE_` prefix for variables to be exposed at build time (e.g., `VITE_API_URL`).
- Create `.env.production` for production builds.
- Build picks up `.env*` automatically via Vite.

Example `.env.production`:
```
VITE_API_URL=https://api.example.com
```

## Troubleshooting
- 404s on deep links: ensure SPA fallback to `index.html` is configured.
- Blank screen after deploy: check content-type headers and that `index.html` and assets exist in `dist/`.
- Incorrect paths under subdirectory: set `base` in `vite.config.ts`.

## Summary
- Use Docker for portable serving with Nginx.
- Use Vercel/Netlify for hassle-free static hosting.
- Use GitHub Actions for CI and optional CD to Pages or container registry.
