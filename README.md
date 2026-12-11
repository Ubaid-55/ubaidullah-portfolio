# Ubaidullah Ghousudeen — Engineering Leadership Portfolio

Full-stack portfolio web application built with **React + Vite** on the frontend and **Node.js + Express + SQLite (`node:sqlite`)** on the backend.

## Features
- **Engineering-First Positioning**: Highlights 11+ years in Plant Operations, Greenfield Factory Construction, ETP/ZLD Commissioning, Preventive Maintenance, Procure-to-Pay, and ISO/LWG Compliance Audits, with AI Agents & Workflow Automation as a supporting edge.
- **Clean, Proofread Content**: Fixes formatting flaws, HTML entities, duplicate role bullets, and noisy certification suffixes from the source PDF.
- **Interactive Portfolio**:
  - Dark Tech & Emerald Accent UI
  - Domain-filtered Projects (`All`, `Industrial Engineering`, `AI & Automation`)
  - Career Progression Timeline, Core Competencies, Certifications & Education
  - Printable Clean Resume modal (`Print / Save PDF`)
  - Contact & Inquiry form persisted to SQLite
- **Open Management Console (`Manage` button)**:
  - View, review, and delete submitted contact inquiries
  - Edit profile details and summary
  - Add or remove projects and experience entries (no password/auth required)

## Project Structure
```text
ubaidullah-portfolio/
├── backend/
│   ├── data/                # SQLite database (auto-created on startup)
│   ├── src/
│   │   ├── db.js            # SQLite schema & CRUD helpers
│   │   ├── seedData.js      # Cleaned portfolio seed data
│   │   └── server.js        # Express REST API + static frontend server
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/      # Navbar, Hero, Projects, Experience, Skills, Contact, Dashboard, ResumeModal
    │   ├── api.js           # Backend API client
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Running Locally

### Option 1: Single Server (Production Build)
From `backend/`:
```powershell
npm.cmd start
```
Then open `http://localhost:4000`.

### Option 2: Development Mode (Hot Reload)
1. Terminal 1 (`backend/`):
   ```powershell
   npm.cmd run dev
   ```
2. Terminal 2 (`frontend/`):
   ```powershell
   npm.cmd run dev
   ```
Then open `http://localhost:5173` (proxies `/api` to `http://localhost:4000`).

## API Endpoints
- `GET /api/health`
- `GET /api/portfolio`
- `PUT /api/profile`
- `GET / POST /api/experiences`, `PUT / DELETE /api/experiences/:id`
- `GET / POST /api/projects`, `PUT / DELETE /api/projects/:id`
- `GET / POST /api/inquiries`, `PATCH / DELETE /api/inquiries/:id`

## Production Environment Variables
- `PORT` (default `4000`): HTTP port for the Express server.
- `DATA_DIR` (default `backend/data`): Directory where `portfolio.db` is stored (set to a persistent disk path in containerized/PaaS deployments).
- `CORS_ORIGIN` (optional): Comma-separated allowed origins when hosting frontend separately.
- `VITE_API_BASE` (optional, frontend build-time, default `/api`): API base URL if frontend is deployed on a separate domain.
