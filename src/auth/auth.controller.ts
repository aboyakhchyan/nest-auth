import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  CreatedUserResponseDto,
  CreateUserRequestDto,
} from './dto/create-user.dto';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiHeader,
  ApiOkResponse,
} from '@nestjs/swagger';
import { LoginUserRequestDto } from './dto/login-user.dto';
import { ILoginResponse, IResponse } from './interfaces/auth.interface';
import { Response, Request } from 'express';
import { ClientType as ClientTypeEnum } from '@common/enums';
import { ClientType } from '@common/decorators/parameter/client-type.decorator';
import { ApiCommonException } from '@common/decorators/method';
import { IUser } from './interfaces/user.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateUserRequestDto })
  @ApiCreatedResponse({
    type: CreatedUserResponseDto,
  })
  @ApiCommonException()
  async signUp(
    @Body() user: CreateUserRequestDto,
  ): Promise<IUser> {
    return this.authService.signUp(user);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: LoginUserRequestDto })
  @ApiOkResponse({
  schema: {
    oneOf: [
      {
        title: ClientTypeEnum.WEB,
        example: {
          accessToken: 'access-token'
        },
      },
      {
        title: ClientTypeEnum.MOBLIE,
        example: {
          accessToken: 'access-token',
          refreshToken: 'refresh-token'
        },
      }
    ]
  }
})
  @ApiHeader({
    name: 'x-client-type',
    required: true,
    schema: {
      type: 'string',
      enum: ['web', 'mobile'],
    },
  })
  async signIn(@Res({passthrough: true}) res: Response, @Body() data: LoginUserRequestDto, @ClientType() clientType: ClientTypeEnum): Promise<ILoginResponse> {
    return this.authService.signIn(res, data, clientType);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ schema: { example: { message: 'ok' } } })
  async signOut(@Res({passthrough: true}) res: Response): Promise<IResponse> {
    return this.authService.signOut(res);
  }


  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(@Req() req: Request, @Res({passthrough: true}) res: Response, @ClientType() clientType: ClientTypeEnum) {
    return this.authService.refresh(req, clientType);
  }
}
