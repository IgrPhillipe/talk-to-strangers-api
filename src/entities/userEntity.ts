/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
export enum UserGender {
  male = 'M',
  female = 'F',
  other = 'O',
}

export enum UserTags {
  allowed = 'ALLOWED',
  banned = 'BANNED',
}

export type UserEntity = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  gender: UserGender;
  country: string;
  birthday: Date;
  verificationCode?: string;
  expirationCode?: Date;
  isAtTalk: boolean;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
  tag: string;
};

export type UserConversation = {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  user: UserEntity;
};

export type UserEntityWithRelations = UserEntity & {
  conversations: UserConversation[];
};
