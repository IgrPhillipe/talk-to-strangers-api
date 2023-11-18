import prisma from '@database/client';
import { Conversation, Prisma } from '@prisma/client';

import {
  ConversationEntity,
  ConversationEntityWithRelations,
  UserIntoConversation,
} from 'src/entities';
import { PrismaException } from 'src/exceptions';

class ConversationRepository {
  toDomain(data: Conversation): ConversationEntity {
    const { userId, otherUserId, ...conversationProps } = data;

    const conversation: ConversationEntity = {
      ...conversationProps,
      user: { id: userId },
      otherUser: { id: otherUserId },
    };

    return conversation;
  }

  toDomainWithRelations(
    data: Conversation & {
      user: UserIntoConversation;
      otherUser: UserIntoConversation;
    },
  ): ConversationEntityWithRelations {
    const { userId, otherUserId, user, otherUser, ...conversationProps } = data;

    const conversation: ConversationEntityWithRelations = {
      ...conversationProps,
      user,
      otherUser,
    };

    return conversation;
  }

  async create(
    data: Omit<Prisma.ConversationCreateInput, 'createdAt' | 'updatedAt'>,
  ): Promise<ConversationEntity> {
    try {
      const conversation = await prisma.conversation.create({ data });

      return this.toDomain(conversation);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAll(): Promise<ConversationEntityWithRelations[] | null> {
    try {
      const conversations = await prisma.conversation.findMany({
        include: {
          user: true,
          otherUser: true,
        },
      });

      if (!conversations) return null;

      const allConversations = conversations.map((conversation) =>
        this.toDomainWithRelations(conversation),
      );

      return allConversations;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findById(id: string): Promise<ConversationEntityWithRelations | null> {
    try {
      const conversation = await prisma.conversation.findUnique({
        where: { id },
        include: {
          user: true,
          otherUser: true,
        },
      });

      if (!conversation) return null;

      return this.toDomainWithRelations(conversation);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findByUsers(filters: {
    userId: string;
    otherUserId: string;
  }): Promise<ConversationEntityWithRelations | null> {
    try {
      const { otherUserId, userId } = filters;

      const conversation = await prisma.conversation.findFirst({
        where: {
          OR: [
            { userId, otherUserId },
            { userId: otherUserId, otherUserId: userId },
          ],
        },
        include: {
          user: true,
          otherUser: true,
        },
      });

      if (!conversation) return null;

      return this.toDomainWithRelations(conversation);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAllAdminConversations(): Promise<
    ConversationEntityWithRelations[] | null
  > {
    try {
      const conversations = await prisma.conversation.findMany({
        where: {
          otherUserId: process.env.ADMIN_ID as string,
          isVerified: true,
        },
        include: {
          user: true,
          otherUser: true,
        },
      });

      if (!conversations) return null;

      const allConversations = conversations.map((conversation) =>
        this.toDomainWithRelations(conversation),
      );

      return allConversations;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async countAllAdminConversationsForBatchMessages(): Promise<number> {
    try {
      const conversationsQuantity = await prisma.conversation.count({
        where: {
          otherUserId: process.env.ADMIN_ID as string,
          isVerified: true,
        },
      });

      return conversationsQuantity;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAllAdminConversationsForBatchMessages(filters: {
    take: number;
    skip: number;
  }): Promise<Array<{ id: string }> | null> {
    try {
      const { take, skip } = filters;

      const conversations = await prisma.conversation.findMany({
        where: {
          otherUserId: process.env.ADMIN_ID as string,
          isVerified: true,
        },
        select: { id: true },
        take,
        skip,
      });

      if (!conversations) return null;

      return conversations;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async delete(id: string): Promise<ConversationEntity> {
    try {
      const conversation = await prisma.conversation.delete({ where: { id } });

      return this.toDomain(conversation);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async update(
    id: string,
    params: { isVerified: boolean },
  ): Promise<ConversationEntity> {
    try {
      const conversation = await prisma.conversation.update({
        where: { id },
        data: params,
      });

      return this.toDomain(conversation);
    } catch (error) {
      throw new PrismaException(error);
    }
  }
}

export default new ConversationRepository();
