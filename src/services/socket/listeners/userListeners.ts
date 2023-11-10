/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
import { Socket } from 'socket.io';

export enum UserChannelsListener {
  loaded_session_received = 'loaded_session_received',
  join_room = 'join_room',
}

export enum UserChannelsEmitter {
  account_creation = 'account_creation',
  conversation_search = 'conversation_search',
  conversation_connection = 'conversation_connection ',
  session_release = 'session_release',
  conversation_id_emit = 'conversation_id_emit',
}

export const userEventListeners = (socketClient: Socket) => {
  socketClient.on(UserChannelsListener.loaded_session_received, (data) => {
    // get na conversation userId (conversationId)
    // send the conversationId back to the other user
  });

  socketClient.on(UserChannelsListener.join_room, (data) => {
    const { userId } = data;

    if (userId) {
      console.log('User joined room', userId);

      socketClient.join(userId);
    }
  });
};
