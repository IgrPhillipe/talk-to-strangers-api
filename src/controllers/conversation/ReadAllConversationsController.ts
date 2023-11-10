import { NextFunction, Request, Response } from 'express';
import conversationRepository from '@repositories/conversationRepository';

class ReadAllConversationsController {
  async readAll(req: Request, res: Response, next: NextFunction) {
    try {
      const conversations = await conversationRepository.findAll();

      res.locals = {
        status: 200,
        data: {
          data: conversations,
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new ReadAllConversationsController();
