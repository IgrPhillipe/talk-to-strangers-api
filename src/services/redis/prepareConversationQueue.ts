import { ConversationEntity } from 'src/entities';
import { DefaultQueue } from './defaultQueue';

class PrepareConversationQueue extends DefaultQueue<ConversationEntity> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const prepareConversationQueue = new PrepareConversationQueue('PrepareConversationQueue');

export { prepareConversationQueue };
