import prisma from '@database/client';
import { Group, Prisma } from '@prisma/client';

import { GroupEntity } from 'src/entities';
import { FullGroupPrismaException, PrismaException } from 'src/exceptions';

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

  async findByNames(names: string[]): Promise<GroupEntity[] | null> {
    try {
      const groups = await prisma.group.findMany({
        where: { name: { in: names } },
      });

      if (!groups) return null;

      return groups;
    } catch (error) {
      throw new PrismaException(error);
    }
  }

  async enter(
    id: string,
    data: { guests: number },
  ): Promise<GroupEntity | null> {
    try {
      const group = await prisma.group.update({
        where: { id },
        data,
      });

      if (!group) return null;

      return group;
    } catch (error) {
      throw new FullGroupPrismaException('GROUP_FULL');
    }
  }

  async exit(
    id: string,
    data: { guests: number },
  ): Promise<GroupEntity | null> {
    try {
      const group = await prisma.group.update({
        where: { id },
        data,
      });

      if (!group) return null;

      return group;
    } catch (error) {
      throw new FullGroupPrismaException('GROUP_EMPTY');
    }
  }
}

export default new GroupRepository();
