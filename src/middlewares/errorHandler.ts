import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { DefaultException } from 'src/exceptions';
import { HttpException } from './index';

const errorHandler = (
  error: HttpException,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.locals.status = error.status;
  res.locals.message = error.message;

  if (error instanceof ZodError) {
    res.locals.status = 400;
    res.locals.message = error.issues[0].message;
  }

  if (error instanceof DefaultException) {
    res.locals.status = error.statusCode;
    res.locals.message = error.data;
    res.locals.data = {
      type: error.type,
      code: error.code,
    };
  }

  return next();
};

export default errorHandler;
