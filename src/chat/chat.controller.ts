import { Controller, HttpCode, HttpStatus, ParseIntPipe, Post } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { ApiCommonException, Auth } from "@common/decorators/method";
import { User } from "@common/decorators/parameter";
import { IUser } from "auth/interfaces/user.interface";

@Controller('chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) {}

    @Post('create')
    @HttpCode(HttpStatus.CREATED)
    @Auth('jwt')
    @ApiCommonException()
    async createRoom(@User('id', new ParseIntPipe()) id: number) {
        const authorId = id;
        return this.chatService.createRoom(authorId);
    }
}