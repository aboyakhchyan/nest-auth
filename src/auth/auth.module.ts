import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserRepository } from '../prisma/repositories/user.repository';
import { JwtAuthModule } from 'jwt/jwt-auth.module';
import { RedisModule } from 'redis/redis.module';
import { JwtStrategy, JwtWsStrategy } from './strategies/jwt.strategy';


@Module({
  imports: [JwtAuthModule, RedisModule],
  controllers: [AuthController],
  providers: [AuthService, UserRepository, JwtStrategy],
  exports: [AuthService]
})
export class AuthModule {}
