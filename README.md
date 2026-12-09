# Campus Events

A full-stack web application for browsing campus seminars, workshops, talks and
competitions. Signed-in users can add events and can edit or delete only their own.

**Student:** Erva Erdoğan · 2321032050

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
- **Frontend:** React, TypeScript, Vite, React Router, Axios

## Features

- Event list and detail pages loaded from the API
- Upcoming events on the home page (`GET /events/upcoming`)
- Search and category filtering performed by the backend
- Register and login with JWT; the session survives a page refresh
- Add events when signed in; edit and delete only your own events (enforced by the backend with `403`)
- Loading, error and empty states on every page that fetches data
- CORS restricted to a single origin (`CORS_ORIGIN`)

## Project Structure

```
kampus_etkinlikleri/
├── backend/    Express + MongoDB REST API  (see backend/README.md)
└── frontend/   React + TypeScript client   (see frontend/README.md)
```

## Getting Started

You need Node.js 18 or newer and a MongoDB connection string (for example, MongoDB Atlas).
Run the backend and the frontend in two separate terminals.

### 1. Clone

```bash
git clone https://github.com/ervaerdgn/kampus_etkinlikleri.git
cd kampus_etkinlikleri
```

### 2. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your own values:

```
PORT=3000
MONGODB_URI=<your MongoDB connection string>
JWT_SECRET=<a long random string>
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
```

```bash
npm run seed   # loads sample data
npm run dev    # starts the API at http://localhost:3000
```

### 3. Frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`:

```
VITE_API_BASE_URL=http://localhost:3000
```

```bash
npm run dev    # starts the app at http://localhost:5173
```

## Notes

- The API address is never hardcoded; the frontend reads it from `VITE_API_BASE_URL`.
- `.env` files are not committed; use the `.env.example` files as templates.
- All dates in the API use the `DD-MM-YYYY` format.
- API details: [backend/README.md](backend/README.md)