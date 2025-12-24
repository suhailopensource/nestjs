## Movie Booking Backend

Backend for a movie ticket booking application.

- **Tech**: NestJS, TypeScript, Sequelize, Postgres, BullMQ, Redis
- **API base**: `/api`
- **Swagger**: `/api/docs`

## Local setup

1) Create env file:

```bash
cp .env.example .env
```

2) Start Postgres + Redis:

```bash
docker compose up -d
```

3) Install dependencies and run the API:

```bash
npm i
npm run start:dev
```

Open Swagger at `http://localhost:3000/api/docs`.

## Minimal workflow (happy path)

1) Register + login:
- `POST /api/auth/register`
- `POST /api/auth/login` (use returned `accessToken` as `Authorization: Bearer ...`)

2) Create catalogue data:
- `POST /api/movies`
- `POST /api/theatres`
- `POST /api/theatres/:theatreId/screens`
- `POST /api/screens/:screenId/seats/generate`
- `POST /api/shows`

3) Check seats + book:
- `GET /api/shows/:id/seats`
- `POST /api/bookings` (creates a **HELD** booking and schedules expiry via BullMQ)
- `POST /api/bookings/:id/confirm` (marks **CONFIRMED** and creates a mock payment)

## Notes

- **Seat locking**: enforced by a unique constraint on `(showId, seatId)` in `booking_seats`.
- **Hold expiry**: BullMQ job runs after `BOOKING_HOLD_MINUTES` and releases seats for non-confirmed bookings.

