import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ConsoleLogger, ValidationPipe } from '@nestjs/common';
import { AllExeptionsFilter } from '@common/filters/all-exeption.filter';
import { CustomLogger } from '@common/logger/logger.service';
import { IApi, IClient } from '@common/interfaces';
import { setupSwagger } from '@configs/swagger.config';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  const logger = new ConsoleLogger();
  const configService: ConfigService = app.get(ConfigService);
  const api = configService.getOrThrow<IApi>('api') ?? 3000;
  const CLIENT = configService.getOrThrow<IClient>('client');

  app.use(cookieParser()); 
  app.enableCors({
    origin: [CLIENT],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    exposedHeaders: ['Set-Cookie', 'Content-Disposition'],
    allowedHeaders: ['Authorization', 'X-Api-Key'],
  });

  app.setGlobalPrefix(api.prefix);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExeptionsFilter(new CustomLogger()));

  setupSwagger(app);

  await app.listen(api.port, () => {
    logger.log(`Server runing in http://${api.host}:${api.port}`, 'Start')
  });
}
bootstrap();
