import prisma from '@database/client';
import { Prisma, User } from '@prisma/client';

class UserRepository {
  async create(data: Prisma.UserCreateInput): Promise<User> {
    const user = await prisma.user.create({ data });

    return user;
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });

    return user;
  }

  async findByEmail(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });

    return user;
  }

  async update(id: string, data: Prisma.userUpdateInput): Promise<User> {
    const user = await prisma.user.update({ where: { id }, data });

    return user;
  }

  async delete(id: string): Promise<User> {
    const user = await prisma.user.delete({ where: { id } });

    return user;
  }

  async findAll(footyId: string): Promise<User[]> {
    const users = await prisma.user.findMany();

    return users;
  }
}

export default new UserRepository();
