import { Router } from 'express';
import {
  ConversationRequestController,
  DeleteConversationController,
  ReadyToChatController,
  CancelConversationRequestController,
  ReadAllConversationsController,
} from '@controllers/conversation';

const UserRouter = Router();

UserRouter.route('/conversation/request').post(
  ConversationRequestController.request,
);

UserRouter.route('/conversation/cancel-request/:id').post(
  CancelConversationRequestController.cancel,
);

UserRouter.route('/conversation/trigger-queue').get(
  ReadyToChatController.readyToChat,
);

UserRouter.route('/conversation').get(ReadAllConversationsController.readAll);

UserRouter.route('/conversation/:id').delete(
  DeleteConversationController.delete,
);

export default UserRouter;
