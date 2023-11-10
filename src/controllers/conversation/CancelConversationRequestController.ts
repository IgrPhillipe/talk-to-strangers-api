import { NextFunction, Request, Response } from 'express';
import { conversationRequestQueue } from 'src/services/redis';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';

class CancelConversationRequestController {
  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      requiredFieldsValidator({ id });

      const user = await userRepository.findById(id);

      if (!user) {
        throw new EntityNotFoundException({
          field: 'userId',
          message: `User not found ${id}`,
        });
      }

      const queue = await conversationRequestQueue.getQueue();

      if (queue.length) {
        const findUserInQueue = queue.findIndex(
          (userInQueue) => userInQueue.id === id,
        );

        if (findUserInQueue !== -1) {
          await conversationRequestQueue.removeUserFromQueue(id);
        }
      }

      res.locals = {
        status: 204,
        data: {},
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new CancelConversationRequestController();
