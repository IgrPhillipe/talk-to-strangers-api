import { NextFunction, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';

import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';

import {
  AlreadyRegisteredException,
  DefaultException,
  ExceptionTypes,
  InvalidCredentialsException,
} from 'src/exceptions';

const EIGHTEEN_YEARS_IN_MILLISECONDS = 18 * 365 * 24 * 60 * 60 * 1000;

class RegisterUserController {
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        email,
        password,
        confirmPassword,
        firstName,
        lastName,
        country,
        gender,
        birthday,
      } = req.body;

      requiredFieldsValidator({
        email,
        password,
        confirmPassword,
        firstName,
        lastName,
        gender,
        birthday,
        country,
      });

      const userExists = await userRepository.findByEmail(email);

      if (userExists)
        throw new AlreadyRegisteredException({
          field: 'email',
          message: 'Email already registered',
        });

      const userAgeInMilliseconds =
        new Date().getTime() - new Date(birthday).getTime();

      if (userAgeInMilliseconds < EIGHTEEN_YEARS_IN_MILLISECONDS)
        throw new DefaultException({
          code: 'USER_UNDERAGE',
          message: 'User under allowed age',
          type: ExceptionTypes.USER,
          statusCode: 400,
        });

      if (password !== confirmPassword) throw new InvalidCredentialsException();

      const hashedPassword = await bcryptjs.hash(password, 10);

      const user = await userRepository.create({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        birthday,
        country,
        gender,
      });

      res.locals = {
        status: 201,
        data: user,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export default new RegisterUserController();
