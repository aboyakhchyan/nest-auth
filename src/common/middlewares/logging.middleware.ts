import { CustomLogger } from '@common/logger/logger.service';
import {
  Injectable,
  type NestMiddleware,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  constructor(private readonly logger: CustomLogger) {}

  use(req: Request, res: Response, next: NextFunction) {
    this.logger.log(
      `[Method]: ${req.method}, [Url]: ${req.originalUrl}`,
      'Request',
    );
    next();
  }
}
