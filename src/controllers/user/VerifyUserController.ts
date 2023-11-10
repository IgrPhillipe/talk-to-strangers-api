import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';

import {
  AlreadyRegisteredException,
  DefaultException,
  EntityNotFoundException,
  ExceptionTypes,
} from 'src/exceptions';

class VerifyUserController {
  verify = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, verificationCode } = req.body;

      requiredFieldsValidator({
        email,
        verificationCode,
      });

      const user = await userRepository.findByEmail(email);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const {
        verificationCode: userVerificationCode,
        expirationCode,
        isVerified,
      } = user;

      if (isVerified) {
        throw new AlreadyRegisteredException({
          field: 'email',
          message: 'Email already verified',
        });
      }

      const userHasNoVerificationCode = !userVerificationCode;
      const verificationCodesDiffer = verificationCode !== userVerificationCode;

      if (userHasNoVerificationCode || verificationCodesDiffer)
        throw new DefaultException({
          type: ExceptionTypes.USER,
          code: 'INVALID_VERIFICATION_CODE',
          message: 'Invalid verification code',
          statusCode: 400,
        });

      if (!expirationCode)
        throw new DefaultException({
          type: ExceptionTypes.SYSTEM,
          code: 'INVALID_EXPIRATION_CODE',
          message: 'Invalid expiration code',
          statusCode: 400,
        });

      const verificationCodeHasExpired =
        new Date().getTime() > new Date(expirationCode).getTime();

      if (verificationCodeHasExpired)
        throw new DefaultException({
          type: ExceptionTypes.USER,
          code: 'VERIFICATION_CODE_EXPIRED',
          message: 'Verification code has expired',
          statusCode: 400,
        });

      await userRepository.update(user?.id, {
        verificationCode: null,
        expirationCode: null,
        isVerified: true,
      });

      res.locals = {
        status: 204,
        data: {},
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export default new VerifyUserController();
