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

## CI

`.github/workflows/ci.yml` runs on every push and pull request. It lints and builds the frontend, validates `backend/db.json`, runs the Jest + React Testing Library tests, and runs the Playwright end-to-end tests.

## Test Evidence

- Jest command: `cd tests && npm test`
- Playwright command: `cd tests && npm run test:e2e`
- Passing test log: `docs/bonus_testing.pdf`
