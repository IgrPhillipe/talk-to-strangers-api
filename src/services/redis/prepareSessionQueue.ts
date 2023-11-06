import { DefaultQueue } from './defaultQueue';

type SessionType = {
  id: string; // conversationId
};

class PrepareSessionQueue extends DefaultQueue<SessionType> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const prepareSessionQueue = new PrepareSessionQueue('PrepareSessionQueue');

export { prepareSessionQueue };
