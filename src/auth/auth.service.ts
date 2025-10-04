import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import {  CreateUserRequestDto } from './dto/create-user.dto';
import { UserRepository } from '../prisma/repositories';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { IJwt } from '@common/interfaces';
import { hash, verify } from 'argon2';
import { LoginUserRequestDto } from './dto/login-user.dto';
import { ILoginResponse, IResponse } from './interfaces/auth.interface';
import { Request, Response } from 'express';
import { isDev } from '@common/utils/is-dev.util';
import { ClientType } from '@common/enums';
import type { IUser } from './interfaces/user.interface';

@Injectable()
export class AuthService {
  private readonly JWT: IJwt;
  constructor(
    private readonly userRepo: UserRepository,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    this.JWT = this.configService.getOrThrow<IJwt>('jwt');
  }

  async signUp(
    user: CreateUserRequestDto,
  ): Promise<IUser> {
    const existingUser = await this.userRepo.findByEmail(user.email);

    if (existingUser) {
      throw new BadRequestException('User already exist');
    }

    const hashedPassword = await hash(user.password);

    const { password, ...createdUser } = await this.userRepo.create({
      ...user,
      password: hashedPassword,
    });

    return createdUser
  }

  async signIn(
    res: Response,
    data: LoginUserRequestDto,
    clientType: ClientType,
  ): Promise<ILoginResponse> {
    const { email, password } = data;

    const existingUser = await this.userRepo.findByEmail(email);

    if (!existingUser) {
      throw new BadRequestException('Something went wrong, User not found');
    }

    const correctPassword = await verify(existingUser.password, password);

    if (!correctPassword) {
      throw new BadRequestException('Something went wrong, User not found');
    }

    const validClientTypes = Object.values(ClientType);
    if (!validClientTypes.includes(clientType)) {
      throw new BadRequestException('Invalid client type');
    }

    const payload =
      clientType === ClientType.WEB
        ? await this.AuthWeb(res, existingUser.id)
        : await this.AuthMobile(existingUser.id);

    return payload;
  }

  async refresh(req: Request, clientType: ClientType) {
    const refreshToken =
      clientType === ClientType.WEB
        ? req.cookies['refreshToken']
        : req.headers['x-refresh-token'];

    if(!refreshToken) {
      throw new UnauthorizedException('Token invalid')
    }

    const payload = await this.jwtService.verifyAsync(refreshToken, { secret: this.JWT.refresh });

    const user = await this.userRepo.findById(payload.id);

    if(!user) {
      throw new UnauthorizedException('User not found')
    }

    const accessToken = await this.generateAccessToken(user.id);

    return {
      accessToken
    }
  }

  async signOut(res: Response): Promise<IResponse> {
    this.clearCookie(res);

    return { message: 'ok' };
  }

  async validate (id: number) {
    const user = await this.userRepo.findById(id)

    if(!user) {
      throw new UnauthorizedException('User not found')
    }

    return user;
  }

  private AuthWeb = async (
    res: Response,
    id: number,
  ): Promise<ILoginResponse> => {
    const [accessToken, refreshToken] = await Promise.all([
      this.generateAccessToken(id),
      this.generateRefreshToken(id),
    ]);

    this.setCookie(res, refreshToken);

    return {
      accessToken,
    };
  };

  private AuthMobile = async (id: number): Promise<ILoginResponse> => {
    const [accessToken, refreshToken] = await Promise.all([
      this.generateAccessToken(id),
      this.generateRefreshToken(id),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  };

  private clearCookie = (res: Response) => {
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: !isDev(this.configService),
      sameSite: 'lax',
    });
  };

  private setCookie = (res: Response, token: string) => {
    res.cookie('refreshToken', token, {
      httpOnly: true,
      secure: !isDev(this.configService),
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  };

  private generateAccessToken = (id: number) => {
    return this.jwtService.signAsync(
      { id },
      { secret: this.JWT.access, expiresIn: this.JWT.accessTtl },
    );
  };

  private generateRefreshToken = (id: number) => {
    return this.jwtService.signAsync(
      { id },
      { secret: this.JWT.refresh, expiresIn: this.JWT.refreshTtl },
    );
  };
}
