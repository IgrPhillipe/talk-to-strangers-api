import { NextFunction, Request, Response } from 'express';

import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';

class ForgotPasswordController {
  private readonly resetPasswordDataGenerator = (): {
    verificationCode: string;
    expirationCode: Date;
  } => {
    const currTime = new Date();
    currTime.setHours(currTime.getHours() + 1);

    return {
      verificationCode: String(Math.floor(100000 + Math.random() * 900000)),
      expirationCode: currTime,
    };
  };

  forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body;

      requiredFieldsValidator({ email });

      const user = await userRepository.findByEmail(email);

      if (!user) {
        res.locals = { status: 204 };
        return next();
      }

      const { verificationCode, expirationCode } =
        this.resetPasswordDataGenerator();

      await userRepository.update(user.id, {
        verificationCode,
        expirationCode,
      });

      // send email with token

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

export default new ForgotPasswordController();
