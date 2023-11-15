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

  subClient.subscribe('ready_to_chat', (data) => {
    // pair: { userId, otherUserId, conversationId }, roomName: userId
    const { pair, roomName } = JSON.parse(data);

    socketEventEmitterService.emit({
      channel: 'ready_to_chat',
      data: { pair },
      roomName,
    });
  });

  subClient.subscribe('group-25804326-79c9-430b-8f6e-92e567fc9c69', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-25804326-79c9-430b-8f6e-92e567fc9c69`,
      data: { total },
    });
  });

  subClient.subscribe('group-491a462f-9f25-4eb6-b4ba-366fd59af92f', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-491a462f-9f25-4eb6-b4ba-366fd59af92f`,
      data: { total },
    });
  });

  subClient.subscribe('group-ef035c32-2ae8-4201-b359-5e6142f0f101', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-ef035c32-2ae8-4201-b359-5e6142f0f101`,
      data: { total },
    });
  });

  subClient.subscribe('group-3d78bf87-8647-4bf2-ae85-b11d5c602cff', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-3d78bf87-8647-4bf2-ae85-b11d5c602cff`,
      data: { total },
    });
  });

  subClient.subscribe('group-4902e244-704b-4b86-9e78-179b24f4c3a2', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-4902e244-704b-4b86-9e78-179b24f4c3a2`,
      data: { total },
    });
  });

  subClient.subscribe('group-ac595a9f-4c71-4688-b024-b50685a0749c', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-ac595a9f-4c71-4688-b024-b50685a0749c`,
      data: { total },
    });
  });

  subClient.subscribe('group-3cf9ab21-a4ba-4559-b323-294ff5fb9a60', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-3cf9ab21-a4ba-4559-b323-294ff5fb9a60`,
      data: { total },
    });
  });

  subClient.subscribe('group-4bcb455b-36d2-4054-8e7a-8a901807efc9', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-4bcb455b-36d2-4054-8e7a-8a901807efc9`,
      data: { total },
    });
  });

  subClient.subscribe('group-ecce9a04-4a4d-449b-bbbf-c2256226d57f', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-ecce9a04-4a4d-449b-bbbf-c2256226d57f`,
      data: { total },
    });
  });

  subClient.subscribe('group-d547b19a-5890-406f-8073-16ebc42c5bb7', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-d547b19a-5890-406f-8073-16ebc42c5bb7`,
      data: { total },
    });
  });

  subClient.subscribe('group-ba5e6002-e376-45db-9147-cace2f3dcf2c', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-ba5e6002-e376-45db-9147-cace2f3dcf2c`,
      data: { total },
    });
  });

  subClient.subscribe('group-10cecdb4-b7e2-4a77-9756-94be9bee164e', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-10cecdb4-b7e2-4a77-9756-94be9bee164e`,
      data: { total },
    });
  });

  subClient.subscribe('group-b3e4da4a-56c7-4216-bffe-0a3a075f4cab', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-b3e4da4a-56c7-4216-bffe-0a3a075f4cab`,
      data: { total },
    });
  });

  subClient.subscribe('group-740cde5b-613b-4673-9df8-903013be5886', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-740cde5b-613b-4673-9df8-903013be5886`,
      data: { total },
    });
  });

  subClient.subscribe('group-6ee9772a-9030-4688-95a0-b1466c23204e', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-6ee9772a-9030-4688-95a0-b1466c23204e`,
      data: { total },
    });
  });

  subClient.subscribe('group-76244221-92c3-4594-8a6d-30dead858b6b', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-76244221-92c3-4594-8a6d-30dead858b6b`,
      data: { total },
    });
  });

  subClient.subscribe('group-e6991177-9c05-4a18-ae91-3f01e57b7058', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-e6991177-9c05-4a18-ae91-3f01e57b7058`,
      data: { total },
    });
  });

  subClient.subscribe('group-a0a964f2-0a7f-4a17-b592-9baa2bd41cfd', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-a0a964f2-0a7f-4a17-b592-9baa2bd41cfd`,
      data: { total },
    });
  });

  subClient.subscribe('group-975b6f23-e9d0-40dd-b1f8-5ecf7e05d107', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-975b6f23-e9d0-40dd-b1f8-5ecf7e05d107`,
      data: { total },
    });
  });

  subClient.subscribe('group-8a83e8ca-1c0d-48e9-b5aa-5a5456eeeeb9', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-8a83e8ca-1c0d-48e9-b5aa-5a5456eeeeb9`,
      data: { total },
    });
  });

  subClient.subscribe('group-548fdb18-25c4-407e-b59b-e2ea0226def9', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-548fdb18-25c4-407e-b59b-e2ea0226def9`,
      data: { total },
    });
  });

  subClient.subscribe('group-6b654d87-eda0-4026-9199-594a46be1963', (data) => {
    const { total } = JSON.parse(data);
    socketEventEmitterService.emit({
      channel: `group-6b654d87-eda0-4026-9199-594a46be1963`,
      data: { total },
    });
  });
};
