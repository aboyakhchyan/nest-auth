import { REDIS_CLIENT } from '@common/constants';
import { Inject, Injectable } from '@nestjs/common';
import type { RedisClientType } from 'redis';

@Injectable()
export class RedisService {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: RedisClientType) {}

  async set(key: string, value: string, ttl?: number): Promise<boolean> {
    const result = ttl
      ? await this.redis.set(key, value, { EX: ttl })
      : await this.redis.set(key, value);

    return result === 'OK';
  }

  async get(key: string): Promise<string | null> {
    return this.redis.get(key);
  }

  async del(key: string): Promise<number> {
    return this.redis.del(key);
  }
}
