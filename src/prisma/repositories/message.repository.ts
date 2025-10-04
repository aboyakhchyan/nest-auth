import { Injectable } from '@nestjs/common';
import { BaseRepository } from './base.repository';
import { PrismaService } from 'prisma/prisma.service';
import { Message as MessageModel } from '@prisma/client';

@Injectable()
export class MessageRepository extends BaseRepository<MessageModel> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, 'Message');
  }
}
