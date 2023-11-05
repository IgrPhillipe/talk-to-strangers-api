import { NextFunction, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';

import { TokenService } from 'src/services';
import userRepository from '@repositories/userRepository';
import { requiredFieldsValidator } from 'src/validation';
import { InvalidCredentialsException } from 'src/exceptions/invalidCredentialsException';

class LoginController {
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      requiredFieldsValidator({ email, password });

      const user = await userRepository.findByEmail(email);

      if (!user) throw new InvalidCredentialsException();

      const checkPassword = await bcryptjs.compare(password, user.password);

      if (!checkPassword) throw new InvalidCredentialsException();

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
          user: userDTO,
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
