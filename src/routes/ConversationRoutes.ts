import { Router } from 'express';
import {
  ConversationRequestController,
  DeleteConversationController,
  ReadyToChatController,
  CancelConversationRequestController,
  ReadAllConversationsController,
  SendAdminMessagesController,
  AddAdminMessagesToQueueController,
  UpdateConversationController,
} from '@controllers/conversation';
import auth from '@middlewares/auth';
import permissionChecker, { Roles } from '@middlewares/permissionChecker';

const ConversationRouter = Router();

ConversationRouter.route('/conversation/request').post(
  auth,
  ConversationRequestController.request,
);

ConversationRouter.route('/conversation/cancel-request/:id').post(
  auth,
  CancelConversationRequestController.cancel,
);

ConversationRouter.route('/conversation/trigger-conversations-queue').get(
  ReadyToChatController.readyToChat,
);

ConversationRouter.route('/conversation/send-message').post(
  auth,
  permissionChecker(Roles.ADMIN),
  AddAdminMessagesToQueueController.add,
);

ConversationRouter.route('/conversation/trigger-admin-messages-queue').get(
  SendAdminMessagesController.send,
);

ConversationRouter.route('/conversation').get(
  auth,
  permissionChecker(Roles.ADMIN),
  ReadAllConversationsController.readAll,
);

ConversationRouter.route('/conversation/:id')
  .patch(auth, UpdateConversationController.update)
  .delete(auth, DeleteConversationController.delete);

export default ConversationRouter;
