import { Router } from 'express';
import { LoginController } from '../controllers';

const AuthRouter = Router();

AuthRouter.route('/login').post(LoginController.login);

AuthRouter.route('/login').delete(LoginController.logout);

export default AuthRouter;
