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
import { sendEmail } from 'src/services';
import { getVerifyEmailTemplate } from 'src/helpers/templates/verifyEmailTemplate';
import { AvailableLanguages } from 'src/helpers/templates';
import conversationRepository from '@repositories/conversationRepository';
import { randomUUID } from 'crypto';

const EIGHTEEN_YEARS_IN_MILLISECONDS = 18 * 365 * 24 * 60 * 60 * 1000;

class RegisterUserController {
  private readonly verificationCodeGenerator = (): {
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
      const { verificationCode, expirationCode } =
        this.verificationCodeGenerator();

      const user = await userRepository.create({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        birthday,
        country,
        gender,
        verificationCode,
        expirationCode,
        isVerified: false,
      });

      const adminConversation = await conversationRepository.create({
        user: { connect: { id: user.id } },
        isVerified: false,
        otherUser: { connect: { id: process.env.ADMIN_ID } },
        id: randomUUID(),
      });

      const isBrazilian = user.country === 'Brazil';

      const htmlTemplate = getVerifyEmailTemplate({
        verificationCode,
        expirationCode,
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
        status: 201,
        data: { ...user, adminConversationId: adminConversation.id },
      };

      return next();
    } catch (error) {
      console.log(error);
      return next(error);
    }
  };
}

export default new RegisterUserController();
