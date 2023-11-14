import prisma from '@database/client';
import { Group, Prisma } from '@prisma/client';

import { GroupEntity } from 'src/entities';
import { PrismaException } from 'src/exceptions';

class GroupRepository {
  async create(
    data: Omit<Prisma.GroupCreateInput, 'createdAt' | 'updatedAt'>,
  ): Promise<GroupEntity> {
    try {
      const group = await prisma.group.create({ data });

      return group;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findAll(): Promise<Group[] | null> {
    try {
      const groups = await prisma.group.findMany();

      if (!groups) return null;

      return groups;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findById(id: string): Promise<GroupEntity | null> {
    try {
      const group = await prisma.group.findUnique({
        where: { id },
      });

      if (!group) return null;

      return group;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async findByContinent(filters: {
    continent: string;
  }): Promise<GroupEntity[] | null> {
    try {
      const { continent } = filters;

      const groups = await prisma.group.findMany({
        where: {
          continent,
        },
      });

      if (!groups) return null;

      return groups;
    } catch (error) {
      throw new PrismaException(error);
    }
  }
}

export default new GroupRepository();
