import { NextFunction, Request, Response } from 'express';
import groupRepository from '@repositories/groupRepository';

class GetAllGroupsController {
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const groups = await groupRepository.findAll();

      res.locals = {
        status: 201,
        data: groups,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new GetAllGroupsController();
