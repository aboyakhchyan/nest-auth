import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from 'app.module';
import { AuthModule } from 'auth';
import { CreatedUserResponseDto } from 'auth/dto/create-user.dto';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Nest Project Documentation')
    .setDescription('Open API for project')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    include: [AppModule, AuthModule],
    extraModels: [CreatedUserResponseDto],
  });

  SwaggerModule.setup('docs', app, document);
}
