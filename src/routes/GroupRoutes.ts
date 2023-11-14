import { Router } from 'express';
import GetAllGroupsController from '@controllers/group/GetAllGroupsController';
import GetGroupController from '@controllers/group/GetGroupController';

const GroupRouter = Router();

GroupRouter.route('/group').get(GetAllGroupsController.get);

GroupRouter.route('/group/:id').get(GetGroupController.get);

export default GroupRouter;
