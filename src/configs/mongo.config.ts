import { IMongo } from '@common/interfaces';
import { ConfigService } from '@nestjs/config';

export const getMongoConfig = (configService: ConfigService) => {
  const { uri, name } = configService.getOrThrow<IMongo>('mongo');

  return {
    uri,
    dbName: name,
  };
};
