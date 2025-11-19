# CGATS Curve Smoother

Professional-grade web service for smoothing CGATS curves used in plotter color profile linearization. The tool eliminates measurement noise, preserves curve characteristics, and produces clean CGATS files ready for Onyx Graphics or other RIP software.

> ✨ **New:** Redesigned description/hero page, full documentation suite, and automated tests.

## Table of Contents
1. [Features](#features)
2. [Architecture](#architecture)
3. [Getting Started](#getting-started)
4. [Documentation](#documentation)
5. [Testing](#testing)
6. [Tech Stack](#tech-stack)
7. [Project Structure](#project-structure)
8. [Contributing](#contributing)

---

## Features

- 📁 **Smart Uploads**: Drag-and-drop CGATS files (`.txt`, `.cgats`) with instant validation
- 🧠 **Adaptive Smoothing**: Adjustable 0.1 – 10.0 smoothing range with real-time preview
- 📊 **Interactive Visualization**: Recharts-powered before/after comparisons for CMYK channels
- 🧮 **Data Table Insights**: Delta-aware table with color-coded differences per sample
- 🌍 **Multi-language UI**: Full English/Russian localization with runtime switching
- 📄 **One-click Export**: Download smoothed CGATS files ready for RIP import
- 🧾 **Rich Description Page**: In-app modal describing the workflow, tech stack, and architecture

---

## Architecture

```
Frontend (React + Tailwind + Recharts)
    ↓ Axios / REST
Backend (FastAPI + NumPy + SciPy)
    ↓ File pipeline
CGATS Parser → Smoothing Engine → Writer → Download
```

- **Frontend** hosts the hero/description experience, upload controls, charts, tables, and download section.
- **Backend** exposes `/upload`, `/smooth`, `/download/{session_id}`, and `/health` endpoints.
- **State** is stored in-memory per session (see `docs/API.md` for session schema).

---

## Getting Started

### Quick Start (Docker)
```bash
./start.sh
```
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

### Manual Setup
See [`SETUP.md`](SETUP.md) for detailed backend/frontend setup instructions.

---

## Documentation

| Document | Description |
|----------|-------------|
| [`docs/API.md`](docs/API.md) | Full REST API specification with request/response samples |
| [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md) | Step-by-step user workflow, best practices, troubleshooting, FAQ |
| [`docs/DEVELOPER_GUIDE.md`](docs/DEVELOPER_GUIDE.md) | Architecture deep dive, environment setup, coding conventions, roadmap |
| [`docs/TESTING.md`](docs/TESTING.md) | How to run and extend backend/frontend test suites |
| [`docs/CHANGES.md`](docs/CHANGES.md) | Release notes for the latest UI, docs, and tests update |

---

## Testing

Automated tests cover backend parsing/smoothing/API flows and frontend upload UX.

### Backend Tests
```bash
# inside repo root
pytest backend/tests -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

### All Tests (one command)
```bash
./run-tests.sh
```

> CI runs both suites automatically. Add tests alongside new features to keep coverage strong.

---

## Tech Stack

| Layer | Tools |
|-------|-------|
| Frontend | React 18, Tailwind CSS, Recharts, Axios, React-i18next |
| Backend | FastAPI, NumPy, SciPy, Pydantic |
| Tooling | Jest + React Testing Library, Pytest, Docker, ESLint |

---

## Project Structure

```
cgats-smoother/
├── backend/
│   ├── main.py              # FastAPI app & endpoints
│   ├── parser.py            # CGATS parser
│   ├── smoothing.py         # Smoothing algorithms
│   ├── writer.py            # CGATS writer
│   └── tests/               # Pytest suite
├── frontend/
│   ├── src/App.js           # Main UI + hero page
│   ├── src/components/      # Modular UI components
│   ├── src/locales/         # EN/RU translations
│   └── src/components/*.test.js # Jest tests
├── docs/                    # API, user, and developer guides
├── sample-cgats.txt         # Example file for testing
├── SETUP.md                 # Setup instructions
└── README.md                # This file
```

---

## Contributing

1. Fork and create a feature branch
2. Update translations for any new UI text
3. Add tests for backend and frontend logic
4. Update documentation (README + relevant docs)
5. Open a PR once `pytest` and `npm test` pass

Need help? Check `docs/DEVELOPER_GUIDE.md` or open an issue.
