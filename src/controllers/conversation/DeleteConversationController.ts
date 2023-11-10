import { NextFunction, Request, Response } from 'express';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import { ConversationRepository } from '@repositories/index';
import { EntityNotFoundException } from 'src/exceptions';

class ReadAllConversationsController {
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      requiredFieldsValidator({ id });

      const conversation = await ConversationRepository.findById(id);

      if (!conversation) {
        throw new EntityNotFoundException({
          field: 'conversationId',
          message: `Conversation not found ${id}`,
        });
      }

      await ConversationRepository.delete(id);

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

export default new ReadAllConversationsController();
