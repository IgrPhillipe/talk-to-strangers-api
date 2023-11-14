import { NextFunction, Request, Response } from 'express';
import groupRepository from '@repositories/groupRepository';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';

class CreateGroupController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;

      requiredFieldsValidator({ name });

      const group = await groupRepository.create({ name });

      res.locals = {
        status: 201,
        data: group,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new CreateGroupController();
