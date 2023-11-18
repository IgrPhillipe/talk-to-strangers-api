/* eslint-disable no-continue */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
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

      const allConversationsCount = await conversationRepository.countAllAdminConversationsForBatchMessages();

      const QUERY_LIMIT = Number(process.env.QUERY_LIMIT ?? 500);
      const amountOfQueries = Math.ceil(allConversationsCount / QUERY_LIMIT);

      for (const index of [...Array(amountOfQueries).keys()]) {
        const conversations =
          await conversationRepository.findAllAdminConversationsForBatchMessages({
            take: QUERY_LIMIT,
            skip: QUERY_LIMIT * index,
          });

        if (!conversations) continue;

        await Promise.all(conversations.map(async (conversation) => {
          const { id: conversationId } = conversation;

          await adminMessagesQueue.addToQueue({
            id: randomUUID(),
            conversationId,
            message,
          });
        }));
      }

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
