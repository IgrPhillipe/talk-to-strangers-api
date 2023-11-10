import { NextFunction, Request, Response } from 'express';

import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';
import { sendEmail } from 'src/services';
import {
  AvailableLanguages,
  getForgotPasswordTemplate,
} from 'src/helpers/templates';
import { EntityNotFoundException } from 'src/exceptions';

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
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });
      }

      const { verificationCode, expirationCode } =
        this.resetPasswordDataGenerator();

      await userRepository.update(user.id, {
        verificationCode,
        expirationCode,
      });

      const isBrazilian = user.country === 'Brazil';

      const htmlTemplate = getForgotPasswordTemplate({
        expirationCode,
        verificationCode,
        language: isBrazilian ? AvailableLanguages.PT : AvailableLanguages.EN,
      });

      await sendEmail({
        emailTo: email,
        subject: isBrazilian
          ? 'Talk to Strangers - Recuperar Senha'
          : 'Talk to Strangers - Reset Password',
        htmlTemplate,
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

export default new ForgotPasswordController();
