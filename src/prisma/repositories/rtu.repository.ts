import { Injectable } from '@nestjs/common';
import { BaseRepository } from './base.repository';
import { RoomToUser as RoomToUserModel } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class RoomToUserRepository extends BaseRepository<RoomToUserModel> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, 'RoomToUser');
  }

  
}
