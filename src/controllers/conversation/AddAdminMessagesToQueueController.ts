import { NextFunction, Request, Response } from 'express';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import { adminMessagesQueue } from 'src/services/redis';
import { randomUUID } from 'crypto';
import conversationRepository from '@repositories/conversationRepository';

class AddAdminMessagesToQueueController {
  async add(req: Request, res: Response, next: NextFunction) {
    try {
      const { message } = req.body;

      requiredFieldsValidator({ message });

      const conversations =
        await conversationRepository.findAllAdminConversationsForBatchMessages();

      if (!conversations) return next();

      await Promise.all(conversations.map(async (conversation) => {
        const { id: conversationId } = conversation;

        await adminMessagesQueue.addToQueue({
          id: randomUUID(),
          conversationId,
          message,
        });
      }));

      res.locals = {
        status: 201,
        data: {
          message: 'Message added to queue',
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new AddAdminMessagesToQueueController();
