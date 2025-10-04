import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth';
import envConfig, { getMongoConfig } from '@configs/index';
import { validationSchema } from '@configs/index';
import { PrismaModule } from './prisma/prisma.module';
import { LoggingMiddleware } from '@common/middlewares';
import { CustomLogger } from '@common/logger';
import { JwtAuthModule } from 'jwt/jwt-auth.module';
import { RedisModule } from './redis/redis.module';
import { UserModule } from './user/user.module';
import { MailModule } from './mail/mail.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { MulterConfigModule } from './multer/multer.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';
import { ChatModule } from './chat/chat.module';
import { MongooseModule } from '@nestjs/mongoose';
import { NewsModule } from './news/news.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [envConfig],
      validationSchema,
    }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 10000, limit: 5 }],
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'public')
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getMongoConfig,
      inject: [ConfigService]
    }),
    PrismaModule,
    RedisModule,
    JwtAuthModule,
    AuthModule,
    UserModule,
    MailModule,
    MulterConfigModule,
    ChatModule,
    NewsModule,
  ],
  providers: [
    CustomLogger,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
