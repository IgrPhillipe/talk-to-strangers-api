import { NextFunction, Request, Response } from 'express';
import groupRepository from '@repositories/groupRepository';
import {
  DefaultException,
  EntityNotFoundException,
  ExceptionTypes,
} from 'src/exceptions';
import { pubClient, socketEventEmitterService } from 'src/server';

class ExitGroupController {
  async exit(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: groupId } = req.params;

      const group = await groupRepository.findById(groupId);

      if (!group)
        throw new EntityNotFoundException({
          field: 'group',
          message: 'Group not found',
        });

      if (group.guests < 1)
        throw new DefaultException({
          type: ExceptionTypes.USER,
          code: 'GROUP_EMPTY',
          message: 'Group is empty',
          statusCode: 400,
        });

      const updatedGroup = await groupRepository.exit(groupId, {
        guests: group.guests - 1,
      });

      pubClient.publish(`group-${groupId}`, JSON.stringify({ total: updatedGroup?.guests }));
      socketEventEmitterService.emit({
        channel: `group-${groupId}`,
        data: {
          total: updatedGroup?.guests,
        },
      });

      res.locals = {
        status: 201,
        data: updatedGroup,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new ExitGroupController();
