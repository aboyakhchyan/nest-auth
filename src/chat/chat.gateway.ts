import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { ChatService } from './chat.service';
import { Server, Socket } from 'socket.io';
import { CustomLogger } from '@common/logger';
import { BadRequestException, UseFilters } from '@nestjs/common';
import { AllWsExceptionFilter } from '@common/filters/all-ws-exception.filter';
import { Auth } from '@common/decorators/method';

@WebSocketGateway({
  cors: process.env.CLIENT_URI,
  credentials: true,
  namespace: 'chat',
})
@UseFilters(new AllWsExceptionFilter(new CustomLogger()))
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  constructor(
    private readonly chatService: ChatService,
    private readonly Logger: CustomLogger,
  ) {}
  @WebSocketServer() server: Server;

  afterInit(server: Server) {
    this.Logger.log('WebSocket initialized');
  }

  handleConnection(client: Socket) {
    this.Logger.log(`Client connected: ${client.id}`, 'ws');
  }

  handleDisconnect(client: Socket) {
    this.Logger.log(`Client disconnectd: ${client.id}`, 'ws');
  }

  @Auth('jwt-ws')
  @SubscribeMessage('join:room')
  async handleJoinInRoom(@ConnectedSocket() client: Socket) {
    console.log(client.rooms);
    client.join('room1');
    client.emit('joined:room', 'room1');
  }

  @SubscribeMessage('send:message')
  async handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ) {
    console.log(`Message form ${client.id}: ${message}`);
    this.server.emit('reply:message', message);
  }
}
