# Deployment

## Local Setup

Install dependencies and start the mock API:

```bash
cd backend
npm install
npm start
```

The mock REST API runs at `http://localhost:3001`. It serves `applications`, `users`, `profiles`, and `settings` from `backend/db.json`.

Start the frontend in another terminal:

```bash
cd frontend/app
npm install
npm run dev
```

Vite proxies `/api` requests to `http://localhost:3001`.

## Production Build

```bash
cd frontend/app
npm install
npm run build
```

The build output is written to `frontend/app/dist`.

## Vercel Deployment

1. Import the repository in Vercel.
2. Use the repository root as the project root.
3. Copy `deployment/vercel.json` to the repository root, or apply the same build command, output directory, and rewrite rule in the Vercel dashboard.
4. Deploy the `main` branch.

Live URL: pending first deployment (add the generated Vercel URL here).

## Netlify Deployment

1. Import the repository in Netlify.
2. Copy `deployment/netlify.toml` to the repository root.
3. Deploy the `main` branch.

The configuration builds `frontend/app` and redirects all routes to `index.html` for React Router.

## Docker

Run the full stack with Docker Compose:

```bash
cd deployment
docker compose up --build
```

The site runs at `http://localhost:8080` and the mock API runs internally on port `3001` behind the `/api` proxy.

Build and run individual images:

```bash
docker build -f deployment/Dockerfile -t ar4g4b/jobops:latest .
docker build -f deployment/Dockerfile.api -t ar4g4b/jobops:api .
docker run -p 8080:80 ar4g4b/jobops:latest
```

Docker Hub images: `ar4g4b/jobops:latest` (frontend) and `ar4g4b/jobops:api` (mock API).

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request. It lints and builds the frontend, validates `backend/db.json`, runs the Jest + React Testing Library tests, and runs the Playwright end-to-end tests.

`.github/workflows/cd.yml` runs on every push to `main` and on manual dispatch. It builds and pushes both Docker images to Docker Hub using the `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` repository secrets.

## Test Evidence

- Jest command: `cd tests && npm test`
- Playwright command: `cd tests && npm run test:e2e`
- Passing test log: `docs/bonus_testing.pdf`
