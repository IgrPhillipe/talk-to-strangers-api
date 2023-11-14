import { Router } from 'express';
import {
  GetAllGroupsController,
  GetGroupController,
  CreateGroupController,
  EnterGroupController,
} from '@controllers/group';
import { auth } from '@middlewares/index';

const GroupRouter = Router();

GroupRouter.route('/group')
  .get(auth, GetAllGroupsController.get)
  .post(auth, CreateGroupController.create);

GroupRouter.route('/group/:id')
  .get(auth, GetGroupController.get)
  .post(auth, EnterGroupController.enter);

export default GroupRouter;
