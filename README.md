# JobOps

JobOps is a web application for managing a job search in one place. It allows
users to track job applications, maintain a professional profile, and configure
account and application settings.

## Project Structure

```
JobOps/
├── backend/                  Server-side code and API
├── frontend/
│   ├── app/                  React and Vite application (current)
│   │   ├── public/           Static assets, including logos and icons
│   │   ├── src/
│   │   │   ├── components/   Shared Layout, Navbar, and Footer components
│   │   │   ├── data/         Application mock data
│   │   │   ├── pages/        Route-level screens
│   │   │   ├── App.jsx       Application routes
│   │   │   ├── index.css     Tailwind CSS import and theme rules
│   │   │   └── main.jsx      Application entry point
│   │   ├── index.html        HTML shell and theme initialization
│   │   ├── vite.config.js    Vite configuration
│   │   └── package.json      Dependencies and scripts
│   ├── static-prototype/     Original static HTML and Tailwind prototype
│   └── dist/                 Prebuilt application output
├── docs/                     Project documentation
│   └── wireframes/           UI designs for desktop and mobile
├── deployment/               Deployment configuration and scripts
└── tests/                    Project tests
```

## Frontend Migration

The frontend has been migrated from the static HTML and Tailwind CSS prototype
to React with Vite. The migration was undertaken to support dynamic changes,
including client-side routing, interactive forms and validation, shared layout
components, and runtime theme switching. The original static implementation is
retained in `frontend/static-prototype/` for reference.

## Main Screens

- **Home** – Landing page for the application.
- **Login** – Authentication for existing users.
- **Register** – Account creation.
- **Dashboard** – Overview of the job search.
- **Applications** – List of job applications.
- **Application Form** – Creation and editing of job applications.
- **Application Detail** – Detailed view of an individual application.
- **Profile** – Personal information, preferences, work experience, and education.
- **Settings** – Account settings and theme selection.
- **Not Found** – Fallback page for unknown routes.

## Dark Mode

The application supports System, Light, and Dark theme modes. The theme is
selected in the Settings screen and applied at runtime without reloading the
page. Dark mode styling is implemented for the Home, Login, Application Form,
and Not Found screens, in addition to the Register, Profile, and Settings
screens.

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Development

From the repository root:

```bash
cd frontend/app
npm install
npm run dev
```

Vite will display the local development URL in the terminal.

### Production

From the `frontend/app` directory:

```bash
npm run build
npm run preview
```

The production build is written to `frontend/app/dist`.

### Code Quality

From the `frontend/app` directory:

```bash
npm run lint
```
