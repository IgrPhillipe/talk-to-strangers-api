/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */

import { NextFunction, Response, Request } from 'express';
import { DefaultException, ExceptionTypes } from 'src/exceptions';

export enum Roles {
  ADMIN = 'ADMIN',
  COMMON = 'COMMON',
}

const permissionChecker = (allowedRole: Roles) =>
  async function (req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = res.locals.jwtPayload;

      if (allowedRole === Roles.ADMIN && id !== process.env.ADMIN_ID) {
        throw new DefaultException({
          type: ExceptionTypes.USER,
          code: 'USER_NOT_ALLOWED',
          message: 'User not allowed',
        });
      }

      return next();
    } catch (error: any) {
      return res.status(401).send(error);
    }
  };

export default permissionChecker;
