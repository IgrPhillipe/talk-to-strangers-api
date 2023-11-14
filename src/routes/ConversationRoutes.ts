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

const ConversationRouter = Router();

ConversationRouter.route('/conversation/request').post(
  ConversationRequestController.request,
);

ConversationRouter.route('/conversation/cancel-request/:id').post(
  CancelConversationRequestController.cancel,
);

ConversationRouter.route('/conversation/trigger-conversations-queue').get(
  ReadyToChatController.readyToChat,
);

ConversationRouter.route('/conversation/send-message').post(
  AddAdminMessagesToQueueController.add,
);

ConversationRouter.route('/conversation/trigger-admin-messages-queue').get(
  SendAdminMessagesController.send,
);

ConversationRouter.route('/conversation').get(
  ReadAllConversationsController.readAll,
);

ConversationRouter.route('/conversation/:id').delete(
  DeleteConversationController.delete,
);

ConversationRouter.route('/conversation/:id').patch(
  UpdateConversationController.update,
);

export default ConversationRouter;
