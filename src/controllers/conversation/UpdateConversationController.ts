import { NextFunction, Request, Response } from 'express';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import conversationRepository from '@repositories/conversationRepository';
import { EntityNotFoundException } from 'src/exceptions';

class UpdateConversationController {
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { isVerified } = req.body;
      const { id } = req.params;

      requiredFieldsValidator({ id, isVerified });

      const conversation = await conversationRepository.findById(id);

      if (!conversation) {
        throw new EntityNotFoundException({
          field: 'conversationId',
          message: `Conversation not found ${id}`,
        });
      }

      const updatedConversation = await conversationRepository.update(id, {
        isVerified,
      });

      res.locals = {
        status: 201,
        data: updatedConversation,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new UpdateConversationController();
