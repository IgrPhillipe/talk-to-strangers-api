import prisma from '@database/client';
import { Prisma, User } from '@prisma/client';

import {
  UserConversation,
  UserEntity,
  UserEntityWithRelations,
  UserGender,
  UserTags,
} from 'src/entities';
import { PrismaException } from 'src/exceptions';

type BasicConversation = { id: string; createdAt: Date; updatedAt: Date };

class UserRepository {
  toDomain(data: User): UserEntity {
    const { verificationCode, expirationCode, gender, tag, ...userProps } =
      data;

    const user: UserEntity = {
      ...userProps,
      ...(verificationCode ? { verificationCode } : {}),
      ...(expirationCode ? { expirationCode } : {}),
      gender: data.gender as UserGender,
      tag: data.tag as UserTags,
    };

    return user;
  }

  toDomainWithRelations(
    data: User & {
      myTalks: Array<BasicConversation & { otherUser: User }>;
      talksWithMe: Array<BasicConversation & { user: User }>;
    },
  ): UserEntityWithRelations {
    const {
      verificationCode,
      expirationCode,
      gender,
      tag,
      myTalks,
      talksWithMe,
      ...userProps
    } = data;

    const myConversations: UserConversation[] = myTalks.map((conversation) => ({
      id: conversation.id,
      createdAt: conversation.createdAt,
      updatedAt: conversation.updatedAt,
      user: this.toDomain(conversation.otherUser),
    }));

    const conversationsWithMe: UserConversation[] = talksWithMe.map(
      (conversation) => ({
        id: conversation.id,
        createdAt: conversation.createdAt,
        updatedAt: conversation.updatedAt,
        user: this.toDomain(conversation.user),
      }),
    );

    const user: UserEntityWithRelations = {
      ...userProps,
      ...(verificationCode ? { verificationCode } : {}),
      ...(expirationCode ? { expirationCode } : {}),
      gender: data.gender as UserGender,
      tag: data.tag as UserTags,
      conversations: [...myConversations, ...conversationsWithMe],
    };

    return user;
  }

  async create(
    data: Omit<
      Prisma.UserCreateInput,
      'myTalks' | 'talksWithMe' | 'createdAt' | 'updatedAt' | 'isAtTalk'
    >,
  ): Promise<UserEntity> {
    try {
      const user = await prisma.user.create({ data });

      return this.toDomain(user);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAuthUser(
    id: string,
  ): Promise<{ id: string; tag: UserTags } | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          tag: true,
        },
      });

      if (!user) return null;

      return { ...user, tag: user.tag as UserTags };
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findById(id: string): Promise<UserEntity | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id },
        include: {
          myTalks: {
            select: {
              id: true,
              createdAt: true,
              updatedAt: true,
              otherUser: true,
            },
          },
          talksWithMe: {
            select: {
              id: true,
              createdAt: true,
              updatedAt: true,
              user: true,
            },
          },
        },
      });

      if (!user) return null;

      return this.toDomainWithRelations(user);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findByEmail(email: string): Promise<UserEntityWithRelations | null> {
    try {
      const user = await prisma.user.findFirst({
        where: { email },
        include: {
          myTalks: {
            select: {
              id: true,
              createdAt: true,
              updatedAt: true,
              otherUser: true,
            },
          },
          talksWithMe: {
            select: {
              id: true,
              createdAt: true,
              updatedAt: true,
              user: true,
            },
          },
        },
      });

      if (!user) return null;

      return this.toDomainWithRelations(user);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async update(
    id: string,
    data: Omit<
      Prisma.UserUpdateInput,
      'myTalks' | 'talksWithMe' | 'createdAt' | 'updatedAt'
    >,
  ): Promise<UserEntity> {
    try {
      const user = await prisma.user.update({ where: { id }, data });

      return this.toDomain(user);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async delete(id: string): Promise<UserEntity> {
    try {
      const user = await prisma.user.delete({ where: { id } });

      return this.toDomain(user);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAll(filters: Partial<User>): Promise<UserEntity[]> {
    try {
      const {
        id,
        password,
        firstName,
        lastName,
        country,
        gender,
        email,
        birthday,
        createdAt,
        updatedAt,
        verificationCode,
      } = filters;

      const users = await prisma.user.findMany({
        where: {
          id,
          password,
          verificationCode,
          firstName: { contains: firstName, mode: 'insensitive' },
          lastName: { contains: lastName, mode: 'insensitive' },
          country: { contains: country, mode: 'insensitive' },
          gender: { contains: gender, mode: 'insensitive' },
          email: { contains: email, mode: 'insensitive' },
          birthday: { gte: birthday, lte: birthday },
          createdAt: { gte: createdAt, lte: createdAt },
          updatedAt: { gte: updatedAt, lte: updatedAt },
        },
      });

      return users.map(this.toDomain);
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async countByGroup(groupId: string): Promise<number> {
    try {
      const users = await prisma.user.count({ where: { groupId } });

      return users;
    } catch (error) {
      throw new PrismaException(error);
    }
  }
}

export default new UserRepository();
