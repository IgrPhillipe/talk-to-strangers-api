import { UserEntity } from 'src/entities';
import { DefaultQueue } from './defaultQueue';

class ConversationRequestQueue extends DefaultQueue<
  Pick<UserEntity, 'id' | 'gender' | 'email'>
> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const conversationRequestQueue = new ConversationRequestQueue(
  'ConversationRequestQueue',
);

export { conversationRequestQueue };
