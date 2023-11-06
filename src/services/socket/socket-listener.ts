import { Socket } from 'socket.io';
import { userEventListeners } from './listeners';

export const addAvailableEvents = (socketClient: Socket) => {
  userEventListeners(socketClient);
};
