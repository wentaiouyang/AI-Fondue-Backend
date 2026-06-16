# AI Fondue — Backend

REST API for the [AI Fondue](../ai-fondue-nextjs) quant research frontend.
Express + MongoDB (Mongoose), JWT auth, and a per-user stock watchlist.

## Stack

- **Node + Express** (CommonJS) — matches the other backends in this workspace
- **MongoDB / Mongoose** — users + watchlist
- **JWT** (`jsonwebtoken`) auth, **bcryptjs** password hashing
- **zod** request validation, **vitest** tests

## Setup

```bash
cd ai-fondue-backend
npm install
cp .env.example .env   # then fill in MONGODB_URL + JWT_SECRET
npm run dev            # http://localhost:4000
```

### Environment

| Var              | Description                                   | Default                 |
| ---------------- | --------------------------------------------- | ----------------------- |
| `PORT`           | HTTP port                                     | `4000`                  |
| `CORS_ORIGIN`    | Allowed browser origin(s), comma-separated    | `http://localhost:3000` |
| `MONGODB_URL`    | Mongo connection string                       | —                       |
| `MONGODB_DB`     | Database name                                 | `ai_fondue`             |
| `JWT_SECRET`     | Secret for signing tokens                     | —                       |
| `JWT_EXPIRES_IN` | Token lifetime                                | `7d`                    |

## API

Base URL: `http://localhost:4000`. Authenticated routes need
`Authorization: Bearer <token>`.

### Health
- `GET /health` → `{ status: "ok" }`

### Auth
- `POST /api/auth/register` — body `{ name, email, password }` → `{ token, user }`
- `POST /api/auth/login` — body `{ email, password }` → `{ token, user }`
- `GET /api/auth/me` *(auth)* → `{ user }`

### Watchlist *(all require auth)*
- `GET /api/watchlist` → `{ count, items: [{ symbol, name, note, addedAt }] }`
- `POST /api/watchlist` — body `{ symbol, name?, note? }` → `{ item }` (idempotent upsert)
- `DELETE /api/watchlist/:symbol` → `{ removed, symbol }`

### Errors
JSON `{ error, details? }` with status `400` (validation), `401` (auth),
`409` (duplicate), `404`, `500`.

## Project layout

```
src/
  app.js              Express app factory (routes + middleware)
  server.js           connects Mongo, then listens
  config/             env + db connection
  models/             User, Watchlist (Mongoose schemas)
  middleware/         requireAuth, error handler
  controllers/        auth, watchlist
  routes/             /api/auth, /api/watchlist
  utils/              JWT, asyncHandler, ApiError
test/                 vitest unit tests
```

## Wiring the frontend

Point the Next.js app at this API (e.g. `NEXT_PUBLIC_API_URL=http://localhost:4000`),
store the returned JWT, and send it as a Bearer header on watchlist calls. The
login page (`/login`) and the `＋ 自选` (Watchlist) button on the stock page are
the integration points.
