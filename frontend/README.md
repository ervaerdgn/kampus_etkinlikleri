# Campus Events: Frontend

React + TypeScript client for the Campus Events API, built with Vite.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env`:

```
VITE_API_BASE_URL=http://localhost:3000
```

The backend must be running (see the root `README.md`). Then:

```bash
npm run dev    # http://localhost:5173
```

> Vite only exposes variables that start with `VITE_`. Restart the dev server after editing `.env`.

## Structure

- `src/api/client.ts`: shared Axios instance (base URL from `.env`, adds the `Authorization: Bearer` header) and `getErrorMessage`
- `src/api/event-service.ts`: event API calls
- `src/api/auth-service.ts`: register, login and current-user calls
- `src/context/AuthContext.tsx`: signed-in user and token handling
- `src/context/EventsContext.tsx`: event list state (loading, error, search, category) and add / update / delete
- `src/components/ProtectedRoute.tsx`: redirects signed-out users to `/login`
- `src/pages/`: page components
- `src/utils/format-date.ts`: converts dates between the API format (`DD-MM-YYYY`) and `<input type="date">`
- `src/types/`: shared TypeScript types

## Routes

`/`, `/events`, `/events/:id`, `/login`, `/register`, `/forgot-password`,
`/admin`, `/admin/new`, `/admin/:id/edit` (the last three require sign-in).