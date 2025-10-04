import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

export const Auth = (type: 'jwt' | 'jwt-ws') => {
  return applyDecorators(UseGuards(AuthGuard(type)));
};
