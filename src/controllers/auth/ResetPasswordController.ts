import { NextFunction, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';

import userRepository from '@repositories/userRepository';
import {
  DefaultException,
  EntityNotFoundException,
  ExceptionTypes,
  InvalidCredentialsException,
} from 'src/exceptions';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';

class ResetUserController {
  resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password, confirmPassword, verificationCode } = req.body;

      requiredFieldsValidator({
        email,
        password,
        confirmPassword,
        verificationCode,
      });

      const user = await userRepository.findByEmail(email);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const { verificationCode: userVerificationCode, expirationCode } = user;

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

      if (password !== confirmPassword) throw new InvalidCredentialsException();

      const hashedPassword = await bcryptjs.hash(password, 10);

      await userRepository.update(user.id, {
        password: hashedPassword,
        verificationCode: null,
        expirationCode: null,
      });

      res.locals = {
        status: 201,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export default new ResetUserController();
