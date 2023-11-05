import http from 'http';
import { Server } from 'socket.io';
import { SocketException } from 'src/exceptions/socketException';

class SocketServer {
  private client: null | Server = null;

  create(server: http.Server, options: any): Server {
    if (this.client !== null) {
      return this.client;
    }

    const socketClient = new Server(server, options);

    socketClient.on('connection', (client) => {
      console.log({
        message: `Client connected id: ${client.id}`
      });
    });

    this.client = socketClient;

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
