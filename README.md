# Talk to Strangers API

Backend for a chat app that pairs strangers for one-on-one conversations. Users join a Redis-backed matchmaking queue, get paired every few seconds, are notified of their match over Socket.IO, and chat through TalkJS.

## Features
- User registration for adults only (18+), with bcrypt-hashed passwords; new accounts are marked as verified on sign-up and get a conversation with the admin account
- JWT login, plus email-verification and password-reset codes sent through Gmail SMTP with Nodemailer
- Matchmaking queue stored in Redis: users request or cancel a conversation, and a cron job triggers pairing every 5 seconds
- Pairing sorts the queue by gender, shuffles half of it and skips pairs that have already talked
- Socket.IO server with a Redis adapter that emits `ready_to_chat` to each matched user's room
- Group chats with a guest count: list, create, enter and leave groups
- Reporting a user, which emails the report to the app's own address (`EMAIL_USER`)
- Admin broadcast: the admin account (`ADMIN_ID`) queues a message for every conversation, and a cron job sends it through the TalkJS REST API in batches every second
- Conversations persisted in PostgreSQL with Prisma, with endpoints to list, update and delete them

## Tech Stack
- **Backend:** Node.js 18, TypeScript, Express, Socket.IO, Zod, JSON Web Tokens, Nodemailer, node-cron
- **Database:** PostgreSQL with Prisma, Redis
- **Chat:** TalkJS REST API
- **Tooling:** SWC, ts-node-dev, ESLint, Prettier
- **Infra:** Docker, Docker Compose

## Getting Started

### Prerequisites
- Node.js 18, Yarn
- A PostgreSQL database (not included in `docker-compose.yml`)
- A Redis instance
- A Gmail account with an app password, for the verification, reset and report emails
- A TalkJS app, for the admin broadcast

### Installation
```bash
git clone git@github.com:IgrPhillipe/talk-to-strangers-api.git
cd talk-to-strangers-api
yarn install
cp .env.example .env
```

Fill in `.env`:
- `JWT_ACCESS_SECRET`: any long random string
- `DATABASE_*`: your PostgreSQL connection; `DATABASE_URL` is built from them
- `REDIS_HOST`: Redis connection URL
- `BASE_URL`: URL of this API; the cron jobs call `${BASE_URL}/conversation/trigger-conversations-queue` and `${BASE_URL}/conversation/trigger-admin-messages-queue`
- `ADMIN_ID`: id of the user that acts as admin
- `EMAIL_USER`, `EMAIL_APP_PASSWORD`: Gmail account used to send emails
- `TALK_JS_BASE_URL`, `TALK_JS_APP_KEY`: TalkJS REST API base URL and secret key

### Running
```bash
# locally: applies migrations, then starts the dev server with reload
yarn dev

# or with Docker Compose: the API plus Adminer on port 8080, using the database in .env
docker compose up --build
```
The HTTP API listens on `SERVER_PORT` (3001 by default) and the Socket.IO server listens on port 3000.

Other scripts:
- `yarn build`: compile with SWC to `dist`
- `yarn start`: build and run `dist/server.js`
- `yarn lint`: run ESLint
- `yarn migration`: create and apply a Prisma migration
- `yarn studio`: open Prisma Studio

## Project Structure
```text
src/server.ts        entry point: HTTP server, Socket.IO, Redis and cron jobs
src/app.ts           Express app and middlewares
src/routes/          auth, user, conversation and group routes
src/controllers/     request handlers per route
src/services/        Redis queues, Socket.IO, email and token services
src/repositories/    Prisma data access
src/env/             Zod validation of environment variables
prisma/              schema and migrations
```

## Context
Team project built in November 2023 by Igor Phillipe, Alyson Renan and argas7, with a separate web client. No longer maintained.

## License
MIT. See [LICENSE](LICENSE).
