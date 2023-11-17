import { NextFunction, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';

import { TokenService } from 'src/services';

import {
  InvalidCredentialsException,
  DefaultException,
  ExceptionTypes,
} from 'src/exceptions';
import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';
import conversationRepository from '@repositories/conversationRepository';
import { UserTags } from 'src/entities';

class LoginController {
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      requiredFieldsValidator({ email, password });

      const user = await userRepository.findByEmail(email);

      if (!user) throw new InvalidCredentialsException();

      if (user.tag === UserTags.banned) throw new DefaultException({
        type: ExceptionTypes.USER,
        code: 'USER_BANNED',
        message: 'User banned',
        statusCode: 403,
        data: 'User banned',
      });

      const adminConversation = await conversationRepository.findByUsers({
        otherUserId: process.env.ADMIN_ID as string,
        userId: user.id,
      });

      const checkPassword = await bcryptjs.compare(password, user.password);

      if (!checkPassword) throw new InvalidCredentialsException();

      if (!user.isVerified)
        throw new DefaultException({
          code: 'EMAIL_NOT_VERIFIED',
          type: ExceptionTypes.USER,
          message: 'Email not verified',
          statusCode: 400,
        });

      const tokenService = new TokenService();

      const accessToken = tokenService.generateAccessToken(user.id, '24h');

      const {
        password: hiddenPassword,
        conversations,
        verificationCode,
        expirationCode,
        ...userDTO
      } = user;

      res.locals = {
        status: 200,
        data: {
          user: {
            ...userDTO,
            isAdmin: user.id === process.env.ADMIN_ID,
            adminConversationId: adminConversation?.id,
          },
          accessToken,
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export default new LoginController();
