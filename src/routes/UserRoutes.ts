import { Router } from 'express';
import {
  GetUserController,
  RegisterUserController,
  ReportUserController,
  ResendVerifyEmailController,
  StartConversationController,
  VerifyUserController,
} from '@controllers/user';
import auth from '@middlewares/auth';

const UserRouter = Router();

UserRouter.route('/user/me').get(auth, GetUserController.getUser);

UserRouter.route('/user/report').post(auth, ReportUserController.report);

UserRouter.route('/user/register').post(RegisterUserController.register);

UserRouter.route('/user/start-conversation').post(
  auth,
  StartConversationController.start,
);

UserRouter.route('/user/verify').post(VerifyUserController.verify);

UserRouter.route('/user/resend-verify').post(
  ResendVerifyEmailController.resend,
);

export default UserRouter;
