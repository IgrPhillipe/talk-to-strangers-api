import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import { conversationRequestQueue } from 'src/services/redis';

class ConversationRequestController {
  async request(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body;

      requiredFieldsValidator({ userId });

      const user = await userRepository.findById(userId);

      if (!user) {
        throw new EntityNotFoundException({
          field: 'userId',
          message: `User not found ${userId}`,
        });
      }

      const queue = await conversationRequestQueue.getQueue();

      const userAlreadyInQueue = queue.find(
        (userInQueue) => userInQueue.id === userId,
      );

      if (!userAlreadyInQueue) {
        await conversationRequestQueue.addUserToQueue({
          id: user.id,
          gender: user.gender,
          email: user.email,
        });
      }

      res.locals = {
        status: 201,
        data: {
          message: 'User added to queue',
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new ConversationRequestController();
