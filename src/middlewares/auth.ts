import userRepository from '@repositories/userRepository';
import { Request, Response, NextFunction } from 'express';
import { UserTags } from 'src/entities';
import { TokenService } from 'src/services';

export default async function auth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authToken = req.headers.authorization;

    if (!authToken) {
      return next({
        status: 401,
        message: 'Unauthorized.',
      });
    }

    const [, token] = authToken.split(' ');
    const tokenService = new TokenService();

    const payload = tokenService.verifyAccessToken(token);

    const user = await userRepository.findAuthUser(payload.id);

    if (!user) {
      return next({
        status: 401,
        message: 'Unauthorized.',
      });
    }

    if (user.tag === UserTags.banned) {
      return next({
        status: 403,
        message: 'User banned.',
      });
    }

    res.locals.jwtPayload = payload;

    return next();
  } catch (error: any) {
    return res.status(401).send({ error: error.message });
  }
}
