import 'dotenv/config';

import cron from 'node-cron';
import { createClient } from 'redis';
import { createAdapter } from '@socket.io/redis-adapter';
import server from './app';

import './env';
import './database';
import { SocketEventEmitterService, socketInstance } from './services/socket';
import { userPubSubEvents } from './services/socket/pubsub';
import { triggerConversationQueue } from './services/triggerConversationQueue';

server.listen(process.env.SERVER_PORT, () => {
  console.log(
    `🚀 Server running at http://localhost:${process.env.SERVER_PORT}`,
  );
});

const io = socketInstance.create(server);

export const pubClient = createClient({ url: process.env.REDIS_HOST });
export const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));
  io.listen(3000);
});

cron.schedule('*/5 * * * * *', () => triggerConversationQueue());

export const socketEventEmitterService = new SocketEventEmitterService();

userPubSubEvents();
