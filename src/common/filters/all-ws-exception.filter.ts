import { CustomLogger } from '@common/logger';
import { ArgumentsHost, WsExceptionFilter } from '@nestjs/common';
import { Socket } from 'socket.io';

export class AllWsExceptionFilter implements WsExceptionFilter {
  constructor(private readonly logger: CustomLogger) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const client = host.switchToWs().getClient<Socket>();
    const data = host.switchToWs().getData();

    if (exception instanceof Error) {
      this.logger.error(exception.message, exception.name);
    }

    const isInstaceError = exception instanceof Error;

    client.emit('ws:error', {
      message: isInstaceError ? exception.message : 'Internal server error',
      timestamp: new Date().toISOString(),
      data,
    });
  }
}
