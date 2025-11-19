# Developer Guide

## Overview

This guide is intended for developers who want to contribute to CGATS Curve Smoother. It describes the architecture, development workflow, and testing strategy.

## Architecture

```
frontend/ (React + Tailwind CSS)
 └── src/
     ├── components/
     ├── locales/
     ├── App.js (main UI)
     └── i18n.js (translation setup)

backend/ (FastAPI + Python)
 ├── main.py (API entry point)
 ├── parser.py (CGATS parser)
 ├── smoothing.py (smoothing algorithm)
 ├── writer.py (CGATS writer)
 └── requirements.txt

docs/
 ├── API.md
 ├── USER_GUIDE.md
 └── DEVELOPER_GUIDE.md
```

## Tech Stack

- **Frontend**: React 18, React Router (future), Tailwind CSS, Recharts, Axios, i18next
- **Backend**: FastAPI, Uvicorn, NumPy, SciPy
- **Testing**: Jest + React Testing Library (frontend), Pytest + FastAPI TestClient (backend)
- **Tooling**: ESLint, Prettier (scripts included), Docker for deployment

## Setup

### Backend
1. `python3 -m venv venv`
2. `source venv/bin/activate`
3. `pip install -r backend/requirements.txt`
4. `uvicorn backend.main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

## Environment Variables

- `REACT_APP_API_URL`: URL of the backend API (defaults to `http://localhost:8000`)

## Internationalization

- Strings live in `frontend/src/locales/translations.json`
- Components use `useTranslation()` hook
- Add new keys in both English and Russian sections

## Styling

- Tailwind CSS utility classes
- `frontend/src/index.css` contains base styles
- Follow existing design patterns for new components

## State Management

- React's `useState` per component
- Data flows from App component to child components via props

## API Clients

- Axios for HTTP requests (configured in App.js)
- Keep API URLs central (use `REACT_APP_API_URL`)

## Smoothing Algorithm

- Located in `backend/smoothing.py`
- Uses moving average / smoothing window
- Parameter `smoothness` controls window size

## Tests

### Backend Tests
- Location: `backend/tests/`
- Run: `pytest backend/tests`
- Use FastAPI's TestClient
- Mock file uploads with sample CGATS file

### Frontend Tests
- Location: `frontend/src/__tests__/`
- Run: `npm test`
- Use React Testing Library
- Focus on components behavior and critical flows

## Code Style

- Python: PEP 8 (use `black`/`flake8` if desired)
- JavaScript: ES6+, arrow functions, hooks
- Use descriptive variable names
- Keep components focused

## Adding Features

1. Create a feature branch
2. Update translations for new UI text
3. Add tests for new functionality
4. Update documentation if needed
5. Run tests before submitting PR

## API Changes

- Document changes in `docs/API.md`
- Update frontend clients accordingly
- Keep backwards compatibility where possible

## Deployment

- Use Docker (see `docker-compose.yml`)
- Backend: `backend/Dockerfile`
- Frontend: `frontend/Dockerfile`
- Deploy both services with Docker Compose

## Logging & Error Handling

- Backend uses FastAPI exception handling
- Return meaningful error messages (`detail` field)
- Frontend displays errors above main content

## Reset & Cleanup

- Uploaded files stored in `uploads/`
- Processed files stored in `processed_files/`
- Consider cron job or manual cleanup in production

## Contributing

1. Fork repository
2. Create feature branch
3. Commit changes with descriptive messages
4. Push and open a PR
5. Ensure tests and linting pass

## Roadmap Ideas

- Persistent storage for sessions
- User authentication
- Batch processing
- Additional languages
- Advanced analytics

---

For more details, review:
- `docs/API.md`
- `docs/USER_GUIDE.md`
- `README.md`
