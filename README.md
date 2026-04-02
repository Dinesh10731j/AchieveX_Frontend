# AchieveX Backend

Production-grade backend for **AchieveX**, a goal/manifestation tracking platform with deadlines, reminders, proof submission, social interactions, and real-time notifications.

## Tech Stack

- Node.js + Express.js
- TypeScript (strict mode)
- TypeORM + PostgreSQL
- Redis (cache + rate limiting)
- BullMQ (delayed jobs, retries, reminder/deadline workers)
- Socket.IO (real-time notifications)
- class-validator + class-transformer (DTO validation)
- dotenv (config)
- PM2 (cluster deployment)
- Jest + Supertest (testing)

## Project Structure

```text
src/
+-- config/
+-- modules/
│   +-- auth/
│   +-- user/
│   +-- manifestation/
│   +-- proof/
│   +-- comment/
│   +-- reaction/
│   +-- notification/
+-- common/
│   +-- middleware/
│   +-- decorators/
│   +-- utils/
│   +-- errors/
+-- queues/
│   +-- jobs/
│   +-- workers/
+-- sockets/
+-- database/
│   +-- entities/
│   +-- migrations/
+-- tests/
+-- app.ts
+-- server.ts
```

## Core Features

- JWT auth with refresh tokens and bcrypt password hashing
- Role-based access (`user`, `admin`)
- Manifestation lifecycle (`pending`, `achieved`, `failed`, `expired`)
- Deadline reminders (`1 day`, `1 hour`) and deadline finalization jobs
- Proof submission (image/video/text) with strict type validation
- Goal confidence algorithm:
  - `score = (successRate * 0.5) + (activityScore * 0.3) + (timeFactor * 0.2)`
- Trending and ranking by confidence + engagement
- Social features:
  - nested comments + pagination + soft delete
  - reactions (`like`, `fire`, `clap`) with duplicate prevention
  - follow users
  - bookmark goals
- Notification preferences + real-time Socket.IO events
- Redis-backed rate limiting and caching
- Graceful shutdown for API and workers

## Extra Features Included

- Streak system (updated on achievement/failure)
- Follow users
- Bookmark goals
- Trending goals
- Private vs public goals
- Notification preferences
- Search + filters for manifestations

## Edge Cases Covered

- Deadline passed without proof: goal marked `failed` by worker
- Duplicate proof submission blocked (DB + service guard)
- Invalid file upload MIME types rejected
- Duplicate reactions prevented by unique index
- Queue race conditions mitigated with:
  - deterministic `jobId`
  - idempotency lock key in Redis
  - transactional deadline finalization with row lock

## Environment Setup

1. Copy env file:

```bash
cp .env.example .env
```

2. Start dependencies:

```bash
docker compose up -d
```

3. Install dependencies:

```bash
npm install
```

4. Run migrations:

```bash
npm run migration:run
```

5. Start API + worker (dev):

```bash
npm run dev
npm run dev:worker
```

## API Prefix

Default prefix: `/api/v1`

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`

### Manifestations

- `POST /api/v1/manifestations`
- `GET /api/v1/manifestations`
- `GET /api/v1/manifestations/trending`
- `GET /api/v1/manifestations/:id`

### Proofs

- `POST /api/v1/proofs` (multipart/form-data, `file` optional for text proof)

### Comments

- `POST /api/v1/comments`
- `GET /api/v1/comments?manifestationId=...`
- `DELETE /api/v1/comments/:id`

### Reactions

- `POST /api/v1/reactions`
- `DELETE /api/v1/reactions`

### Notifications

- `GET /api/v1/notifications`
- `PATCH /api/v1/notifications/:id/read`
- `GET /api/v1/notifications/preferences/me`
- `PATCH /api/v1/notifications/preferences/me`

### Users

- `GET /api/v1/users/me`
- `POST /api/v1/users/:id/follow`
- `DELETE /api/v1/users/:id/follow`
- `GET /api/v1/users/:id/followers`
- `GET /api/v1/users/:id/following`
- `POST /api/v1/users/bookmarks/:manifestationId`
- `DELETE /api/v1/users/bookmarks/:manifestationId`
- `GET /api/v1/users/bookmarks/me`

## Testing

```bash
npm test
```

Included tests:

- unit tests for confidence algorithm
- unit tests for queue scheduling (BullMQ mocked)
- unit tests for Redis rate limiter middleware (Redis mocked)
- integration tests for auth routes

## Production Deployment (PM2)

Build:

```bash
npm run build
```

Start with PM2 cluster config:

```bash
pm2 start ecosystem.config.js
```

- `achievex-api`: cluster mode (`instances: max`)
- `achievex-worker`: dedicated queue worker process

## Notes

- `synchronize` is disabled; migrations are required.
- Queue retries use exponential backoff.
- Request validation is strict (`whitelist`, `forbidNonWhitelisted`).
- Security middleware includes Helmet, CORS, input sanitization, and explicit DTO-based payload control.
