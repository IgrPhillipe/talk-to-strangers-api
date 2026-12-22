# Talk to Strangers API

One-on-one chat API with a matchmaking queue, group chats and real-time notifications.

## Features

- Registration for adults only
- Email verification and password reset codes
- Matchmaking queue in Redis, paired every 5 seconds
- Match notifications over Socket.IO
- Group chats and user reports
- Admin broadcast through TalkJS

## Stack

- **Backend:** Node.js 18, TypeScript, Express 4, Socket.IO 4, Zod
- **Database:** PostgreSQL, Prisma 5, Redis
- **Tooling:** SWC, ESLint, Prettier
- **Infra:** Docker

## Setup

Requires Node.js 18, Yarn, PostgreSQL, Redis, a TalkJS app and a Gmail account with an app password.

```bash
git clone git@github.com:IgrPhillipe/talk-to-strangers-api.git
cd talk-to-strangers-api
yarn install
cp .env.example .env # set JWT_ACCESS_SECRET
yarn dev
```

API: `http://localhost:3001`. Socket.IO: port 3000. Variables: [.env.example](.env.example).

Sign-up requires `ADMIN_ID`, the id of an existing user. Create the first in `yarn studio`: bcrypt hash as `password`, `isVerified` true.

`TALK_JS_BASE_URL`: REST URL. `TALK_JS_APP_KEY`: secret key.

## Scripts

| Command | Description |
| --- | --- |
| `yarn migration` | New Prisma migration |
| `yarn studio` | Prisma Studio |

## Status

Unmaintained. Built in 2023.

## Credits

Igor Phillipe, Alyson Renan and argas7.

## License

[MIT](LICENSE)
