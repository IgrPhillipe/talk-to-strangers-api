import { socketEventEmitterService, subClient } from 'src/server';
import { UserChannelsEmitter } from '../listeners';

export const userPubSubEvents = () => {
  subClient.subscribe('the-claw-said:loaded_session_allowed', (data) => {
    const { userId, otherUserId } = JSON.parse(data);

    socketEventEmitterService.emit({
      data: { userId },
      channel: UserChannelsEmitter.session_release,
      roomName: userId,
    });

    socketEventEmitterService.emit({
      data: { userId: otherUserId },
      channel: UserChannelsEmitter.session_release,
      roomName: otherUserId,
    });
  });
};
