import { Role as RoleModel } from '@prisma/client';
import { BaseRepository } from './base.repository';
import { PrismaService } from 'prisma/prisma.service';
import { Injectable } from '@nestjs/common';


@Injectable()
export class RoleRepository extends BaseRepository<RoleModel> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, 'Role');
  }
}
