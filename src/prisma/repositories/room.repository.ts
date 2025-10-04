import { Injectable } from '@nestjs/common';
import { BaseRepository } from './base.repository';
import { Room as RoomModel } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { IChat } from 'chat/interfaces/chat.interface';

@Injectable()
export class RoomRepository extends BaseRepository<RoomModel> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, 'Room');
  }

  findById(id: number): Promise<IChat> {
    return this.prisma['Room'].findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        users: {
          select: {
            roomId: true,
            socketId: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }
}
