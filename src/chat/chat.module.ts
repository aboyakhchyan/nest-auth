import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { CustomLogger } from '@common/logger';
import { JwtWsStrategy } from 'auth/strategies/jwt.strategy';
import { AuthModule } from 'auth';
import { JwtAuthModule } from 'jwt/jwt-auth.module';
import { ChatController } from './chat.controller';
import {
  MessageRepository,
  RoomRepository,
  RoomToUserRepository,
} from 'prisma/repositories';

@Module({
  imports: [AuthModule, JwtAuthModule],
  controllers: [ChatController],
  providers: [
    ChatGateway,
    ChatService,
    CustomLogger,
    JwtWsStrategy,
    RoomRepository,
    RoomToUserRepository,
    MessageRepository,
  ],
})
export class ChatModule {}
