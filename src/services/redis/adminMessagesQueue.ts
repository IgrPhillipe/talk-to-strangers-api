import { DefaultQueue } from './defaultQueue';

type AdminMessage = {
  id: string;
  conversationId: string;
  message: string;
};

class AdminMessagesQueue extends DefaultQueue<AdminMessage> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const adminMessagesQueue = new AdminMessagesQueue('AdminMessagesQueue');

export { adminMessagesQueue };
