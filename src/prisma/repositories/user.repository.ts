import { BaseRepository } from './base.repository';
import { Injectable } from '@nestjs/common';
import { User as UserModel } from '@prisma/client';
import { CreateUserRequestDto } from 'auth/dto/create-user.dto';
import { IUser } from 'auth/interfaces/user.interface';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class UserRepository extends BaseRepository<IUser> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, 'User');
  }

  async findById(id: number): Promise<IUser> {
    return this.prisma['User'].findUnique({
      where: { id },
      include: {
        roles: {
          select: {
            type: true,
          },
        },
      },
    });
  }

  async findMany(): Promise<IUser[]> {
    return this.prisma['User'].findMany({
      select: {
        id: true,
        name: true,
        age: true,
        picture: true,
        isPrivate: true,
      },
    });
  }

  async findByEmail(email: string): Promise<UserModel> {
    return this.prisma['User'].findUnique({ where: { email } });
  }

  async create(data: CreateUserRequestDto): Promise<IUser> {
    const { role, ...userWithoutRole } = data;
    return this.prisma['User'].create({
      data: { ...userWithoutRole, roles: { connect: [{ type: role }] } },
      include: {
        roles: {
          select: {
            type: true,
          },
        },
      },
    });
  }
}
