import { Server } from 'socket.io';
import { SocketException } from 'src/exceptions/socketException';
import { socketInstance } from './socket-server';

export class SocketEventEmitterService {
  private socketClient: Server

  constructor() {
    this.socketClient = socketInstance.getClient();
  }

  async emit(
    params: { channel: string, data: any, roomName?: string },
  ): Promise<void> {
    try {
      const { channel, data, roomName } = params;

      if (roomName) {
        this.socketClient.to(roomName).emit(channel, data);

        return;
      }

      this.socketClient.emit(channel, data);
    } catch (error) {
      throw new SocketException(error);
    }
  }
}
