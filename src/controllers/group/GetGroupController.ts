import { NextFunction, Request, Response } from 'express';
import groupRepository from '@repositories/groupRepository';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import { EntityNotFoundException } from 'src/exceptions';

class GetGroupController {
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      requiredFieldsValidator({ id });

      const group = await groupRepository.findById(id);

      if (!group) {
        throw new EntityNotFoundException({
          field: 'groupId',
          message: `Group not found ${id}`,
        });
      }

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

export default new GetGroupController();
