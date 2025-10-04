import { REDIS_CLIENT } from "@common/constants";
import { getRedisConfig } from "@configs/redis.config";
import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

export const RedisProvider: Provider = {
    provide: REDIS_CLIENT,
    useFactory: getRedisConfig,
    inject: [ConfigService]
}