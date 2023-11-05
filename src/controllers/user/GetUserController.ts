import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';

class GetUserController {
  getUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.jwtPayload;

      const user = await userRepository.findById(id);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const { password: hiddenPassword, ...userDTO } = user;

      res.locals = {
        status: 200,
        data: {
          user: userDTO,
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export default new GetUserController();
