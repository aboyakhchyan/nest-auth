import {
  ConsoleLogger,
  Injectable,
  LoggerService,
  LogLevel,
} from '@nestjs/common';
import { appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

@Injectable()
export class CustomLogger implements LoggerService {
  private readonly logFile = join(__dirname, '../../../logs/general.log');
  private readonly consoleLogger = new ConsoleLogger();

  log(message: any, ctx?: string) {
    this.writeToFile('log', message, ctx);
    this.consoleLogger.log(message, ctx);
  }

  error(message: any, ctx?: string, trace?: string) {
    this.writeToFile('error', message, ctx, trace);
    this.consoleLogger.error(message, ctx);
  }

  warn(message: any, ctx?: string, trace?: string,) {
    this.writeToFile('warn', message, ctx);
    this.consoleLogger.warn(message, ctx);
  }

  private writeToFile(
    level: LogLevel,
    message: any,
    ctx?: string,
    trace?: string,
  ) {
    const now = new Date();
    const date = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();

    const context = ctx ? `[${ctx}]` : '';
    const traceMsg = trace ? `\nTRACE: ${trace}` : '';
    const mergeTime = `${date} | ${day}.${month}.${year}  ${hour}:${minute}:${second} PM`;
    const log = `[${mergeTime}] [${level.toUpperCase()}] ${context} ${message}${traceMsg}\n`;

    const logDir = dirname(this.logFile);
    if (!existsSync(logDir)) {
      mkdirSync(logDir, { recursive: true });
    }

    appendFileSync(this.logFile, log);
  }
}
