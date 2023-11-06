import { UserEntity } from 'src/entities';
import { DefaultQueue } from './defaultQueue';

class RequestConversationQueue extends DefaultQueue<UserEntity> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const requestConversationQueue = new RequestConversationQueue('RequestConversationQueue');

export { requestConversationQueue };
