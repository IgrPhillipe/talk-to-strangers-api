import http from 'http';
import { Server } from 'socket.io';
import { SocketException } from 'src/exceptions/socketException';
import { addAvailableEvents } from './socket-listener';

class SocketServer {
  private client: null | Server = null;

  create(server: http.Server): Server {
    if (this.client !== null) {
      return this.client;
    }

    const socketClient = new Server(server, {
      cors: {
        origin: '*',
      },
    });

    socketClient.on('connection', (client) => {
      console.log(`🔌 Socket client connected: ${client.id}`);
      addAvailableEvents(client);
    });

    this.client = socketClient;

    console.log(`💡 Socket server is running`);

    return this.client;
  }

  getClient(): Server {
    if (this.client) {
      return this.client;
    }

    throw new SocketException('Socket instance not defined!');
  }

  close(): void {
    if (this.client) {
      this.client.disconnectSockets();
    }
  }
}

const socketInstance = new SocketServer();

export { socketInstance };
