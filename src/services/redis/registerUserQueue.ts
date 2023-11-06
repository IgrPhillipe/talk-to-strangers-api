import { UserEntity } from 'src/entities';
import { DefaultQueue } from './defaultQueue';

class RegisterUserQueue extends DefaultQueue<UserEntity> {
  constructor(queueKey: string) {
    super(queueKey);
  }
}

const registerUserQueue = new RegisterUserQueue('RegisterUserQueue');

export { registerUserQueue };
