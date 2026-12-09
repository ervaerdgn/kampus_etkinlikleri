# Campus Events API

A REST API built with Express, MongoDB (Mongoose), and JWT authentication to manage campus events in JSON format.

## Getting Started

```bash
npm install
npm run seed
npm run dev
```

The API runs at `http://localhost:3000`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: `3000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens (required) |
| `JWT_EXPIRES_IN` | Token expiration duration (e.g., `1h`) |
| `CORS_ORIGIN` | The only origin allowed to call the API (e.g., `http://localhost:5173`) |
Copy `.env.example` to `.env` and fill in your own values. Never commit your real MongoDB URI or `JWT_SECRET` to the repository.
## CORS

The API accepts cross-origin requests only from the origin set in `CORS_ORIGIN`.
If the variable is missing, all cross-origin requests are rejected.

## Authentication & Authorization

* Protected endpoints require the `Authorization: Bearer <token>` header.
* Passwords are hashed with `bcryptjs` before being stored; `passwordHash` is never returned in API responses.
* Creating an event (`POST /events`) automatically assigns the authenticated user (`req.user.id`) as the `owner`.
* Only the owner of an event can update (`PATCH`) or delete (`DELETE`) it; unauthorized attempts return `403 Forbidden`.

## REST API Contract

### Auth

| Method | Endpoint | Description | Auth | Success | Errors |
|--------|----------|-------------|------|---------|--------|
| POST | `/auth/register` | Register a new user | No | 201 | 400, 409 |
| POST | `/auth/login` | Log in and receive a JWT token | No | 200 | 401 |
| GET | `/auth/me` | Get the current authenticated user | Yes | 200 | 401 |

### Events & Health

| Method | Endpoint | Description | Auth | Success | Errors |
|--------|----------|-------------|------|---------|--------|
| GET | `/health` | Server health check | No | 200 | - |
| GET | `/events` | List events (`?search=` & `?category=`) | No | 200 | - |
| GET | `/events/upcoming` | Upcoming events sorted by date | No | 200 | - |
| GET | `/events/:id` | Get a single event by ID | No | 200 | 404 |
| POST | `/events` | Create a new event | Yes | 201 | 400, 401 |
| PATCH | `/events/:id` | Update an event (owner only) | Yes | 200 | 400, 401, 403, 404 |
| DELETE | `/events/:id` | Delete an event (owner only) | Yes | 204 | 401, 403, 404 |

All dates use the `"DD-MM-YYYY"` format (e.g., `"15-10-2026"`).

## Error Format

```json
{ "error": { "message": "Event not found" } }
```