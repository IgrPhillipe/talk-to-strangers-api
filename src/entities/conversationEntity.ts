export type BasicUserIntoConversation = {
  id: string;
};

export type UserIntoConversation = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
};

export type ConversationEntity = {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  user: BasicUserIntoConversation;
  otherUser: BasicUserIntoConversation;
}

export type ConversationEntityWithRelations = ConversationEntity & {
  user: UserIntoConversation;
  otherUser: UserIntoConversation;
}
