import { createAdapter } from "@socket.io/redis-adapter";

import { Server as SocketServer } from 'socket.io';
import { createClient } from 'redis';

import { Server } from 'http';

export const initiateSocket = async (httpServer: Server): Promise<SocketServer> => {
  const socketInstance = new SocketServer(httpServer, {
    cors: {
      origin: ['*'],
    },
  });

  console.log('Socket server running');
  const pubClient = createClient({ url: process.env.REDIS_HOST });

  console.log('Redis client running');
  await pubClient.connect();

  console.log('Redis client connected');
  const subClient = pubClient.duplicate();

  console.log('Redis client duplicated');
  socketInstance.adapter(createAdapter(pubClient, subClient));

  console.log('Socket server initiated');
  return socketInstance;
}
