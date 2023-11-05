import { Router } from 'express';
import { GetUserController, RegisterUserController } from '@controllers/user';
import auth from '@middlewares/auth';

const UserRouter = Router();

UserRouter.route('/user/me').get([auth], GetUserController.getUser);
UserRouter.route('/user/register').post(RegisterUserController.register);

export default UserRouter;
