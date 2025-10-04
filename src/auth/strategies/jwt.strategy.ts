import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { AuthService } from 'auth/auth.service';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('jwt.access'),
      algorithms: ['HS256'],
    });
  }

  validate(payload: { id: number }) {
    return this.authService.validate(payload.id);
  }
}

@Injectable()
export class JwtWsStrategy extends PassportStrategy(Strategy, 'jwt-ws') {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: (req) => {
        const token =
          req?.handshake?.auth?.token ||
          req?.handshake?.headers?.authorization?.split(' ')[1];

        return token || null;
      },
      secretOrKey: configService.getOrThrow<string>('jwt.access'),
    });
  }

  async validate(payload: { id: number }) {
    return this.authService.validate(payload.id);
  }
}
