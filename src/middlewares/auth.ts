import { Request, Response, NextFunction } from 'express';
import { TokenService } from 'src/services';

export default async function auth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authToken = req.headers.authorization;

    if (!authToken) {
      next({
        status: 401,
        message: 'Unauthorized.',
      });
    } else {
      const [, token] = authToken.split(' ');
      const tokenService = new TokenService();

      const payload = tokenService.verifyAccessToken(token);

      res.locals.jwtPayload = payload;

      next();
    }
  } catch (error: any) {
    res.status(401).send({ error: error.message });
  }
}
