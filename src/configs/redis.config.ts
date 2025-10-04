import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';

export async function getRedisConfig(configService: ConfigService) {
  const client = createClient({
    url: configService.getOrThrow<string>('redis.uri'),
  });

  try {
    await client.connect();

    return client;
  } catch (err) {
    return new Error('Redis connection failed', err.message);
  }
}
