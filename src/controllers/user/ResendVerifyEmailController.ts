import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';

import { EntityNotFoundException } from 'src/exceptions';
import { getVerifyEmailTemplate } from 'src/helpers/templates/verifyEmailTemplate';
import { AvailableLanguages } from 'src/helpers/templates';
import { sendEmail } from 'src/services';

class ResendVerifyEmailController {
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

  resend = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body;

      requiredFieldsValidator({
        email,
      });

      const user = await userRepository.findByEmail(email);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const { verificationCode, expirationCode } =
        this.resetPasswordDataGenerator();

      await userRepository.update(user.id, {
        verificationCode,
        expirationCode,
      });

      const isBrazilian = user.country === 'Brasil';

      const htmlTemplate = getVerifyEmailTemplate({
        expirationCode,
        verificationCode,
        language: isBrazilian ? AvailableLanguages.PT : AvailableLanguages.EN,
      });

      await sendEmail({
        emailTo: email,
        subject: isBrazilian
          ? 'Talk to Strangers - Verifique seu email'
          : 'Talk to Strangers - Verify your email',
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

export default new ResendVerifyEmailController();
