import { Router } from 'express';
import {
  ReleaseConversationController,
  RequestConversationController,
} from '@controllers/conversation';

const UserRouter = Router();

UserRouter.route('/conversation/request-conversation').post(
  RequestConversationController.request,
);

UserRouter.route('/conversation/trigger-conversation-queue').get(
  ReleaseConversationController.release,
);

export default UserRouter;
