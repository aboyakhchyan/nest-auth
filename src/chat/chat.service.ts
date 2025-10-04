import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import {
  MessageRepository,
  RoomRepository,
  RoomToUserRepository,
} from 'prisma/repositories';

@Injectable()
export class ChatService {
  constructor(
    private readonly roomRepo: RoomRepository,
    private readonly roomToUserRepo: RoomToUserRepository,
    private readonly messagesRepo: MessageRepository,
  ) {}

  async createRoom(authorId: number) {
    const roomName = uuidv4();

    const createdRoom = await this.roomRepo.create({
      name: roomName,
      authorId,
    });

    await this.roomToUserRepo.create({
      roomId: createdRoom.id,
      userId: authorId,
    });

    const result = await this.roomRepo.findById(createdRoom.id);

    const flatResult = result.users.map((u) => ({
      roomId: u.roomId,
      socketId: u.socketId,
      ...u.user,
    }));

    return {
      ...result,
      users: flatResult,
    };
  }
}
