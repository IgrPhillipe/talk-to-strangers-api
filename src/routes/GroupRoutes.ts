import { Router } from 'express';
import {
  GetAllGroupsController,
  GetGroupController,
  CreateGroupController,
  EnterGroupController,
} from '@controllers/group';
import auth from '@middlewares/auth';

const GroupRouter = Router();

GroupRouter.route('/group').get([auth], GetAllGroupsController.get);

GroupRouter.route('/group').post(CreateGroupController.create);

GroupRouter.route('/group/:id').post([auth], EnterGroupController.enter);

GroupRouter.route('/group/:id').get(GetGroupController.get);

export default GroupRouter;
