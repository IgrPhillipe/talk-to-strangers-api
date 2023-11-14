import { Router } from 'express';
import {
  ForgotPasswordController,
  LoginController,
  ResetPasswordController,
} from '@controllers/auth';

const AuthRouter = Router();

AuthRouter.route('/auth/login').post(LoginController.login);

AuthRouter.route('/auth/reset-password').post(
  ResetPasswordController.resetPassword,
);

AuthRouter.route('/auth/forgot-password').post(
  ForgotPasswordController.forgotPassword,
);

export default AuthRouter;
