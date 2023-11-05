import 'dotenv/config';

import { Server as SocketServer } from 'socket.io';

import { createClient } from 'redis';
import { createAdapter } from '@socket.io/redis-adapter';
import server from './app';

import './env';
import './database';

server.listen(process.env.SERVER_PORT, () => {
  console.log(
    `🚀 Server running at http://localhost:${process.env.SERVER_PORT}`,
  );
});

const io = new SocketServer(server, {
  cors: {
    origin: '*',
  },
});

export const pubClient = createClient({ url: process.env.REDIS_HOST });
export const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));
  io.listen(3000);
});
