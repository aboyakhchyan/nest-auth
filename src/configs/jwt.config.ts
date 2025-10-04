import type { JwtModuleOptions } from '@nestjs/jwt';

export async function getJwtConfig(): Promise<JwtModuleOptions> {
  return {
    signOptions: {
      algorithm: 'HS256',
    },
    verifyOptions: {
      algorithms: ['HS256'],
      ignoreExpiration: true
    }
  };
}
