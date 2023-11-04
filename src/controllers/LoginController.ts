import { NextFunction, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';

import { clearCookies, setCookie } from '@repositories/index';
import { TokenService } from 'src/services';
import userRepository from '@repositories/userRepository';

class LoginController {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;

      const user = await userRepository.findByEmail(email);

      if (!user) {
        return next({
          status: 400,
          message: 'Invalid Credentials',
        });
      }

      const checkPassword = await bcryptjs.compare(password, user.password);

      if (!checkPassword) {
        return next({
          status: 400,
          message: 'Invalid Credentials',
        });
      }

      const tokenService = new TokenService();
      const access_token = tokenService.generateAccessToken(user.id, '24h');
      const refreshToken = tokenService.generateRefreshToken(user.id, '5d');

      setCookie(res, 'refresh_token', refreshToken);

      res.locals = {
        status: 200,
        data: {
          id: user.id,
          user,
          access_token,
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      clearCookies(res, 'refresh_token');
      delete req.headers.authorization;

      res.locals = {
        status: 200,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new LoginController();
