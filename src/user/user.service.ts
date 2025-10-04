import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { IResponse } from 'auth/interfaces/auth.interface';
import { IUser } from 'auth/interfaces/user.interface';
import { Response } from 'express';
import { MulterService } from 'multer/multer.service';
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import { UserRepository } from 'prisma/repositories';
import * as path from 'path';
import * as sharp from 'sharp'

@Injectable()
export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly multerService: MulterService,
  ) {}

  async findUser(id: number): Promise<IUser> {
    const existingUser = await this.userRepo.findById(id);

    if (!existingUser) {
      throw new BadRequestException('User not found');
    }

    let { password, ...userWithoutPassword } = existingUser;

    return userWithoutPassword;
  }
async findUsers() {
  let users = await this.userRepo.findMany();

  return await Promise.all(
    users.map(async (user) => {
      if (user.picture) {
        const filepath = path.join(process.cwd(), 'public', user.picture);

        // read and blur with Sharp
        const blurredBuffer = await sharp(filepath)
          .blur(40) // adjust blur strength
          .toBuffer();

        // convert to base64

        return {
          ...user,
          picture: blurredBuffer,
        };
      } else {
        return user;
      }
    }),
  );
}

  async uploadProfilePicture(file: Express.Multer.File, id: number) {
    const user = await this.userRepo.findById(id);
    if (!user) {
      throw new BadRequestException(`User not found`);
    }

    if (user.picture) {
      this.multerService.delete(user.picture);
    }

    const newFilePath = await this.multerService.save(file);

    await this.userRepo.update(id, { picture: newFilePath });

    return { message: 'ok' };
  }

  async downloadUserPicture(res: Response, id: number) {
    const user = await this.userRepo.findById(id);

    if (!user.picture) {
      throw new BadRequestException('User has not picture in profile');
    }

    const filepath = resolve(process.cwd(), 'public', user.picture);

    const stream = createReadStream(filepath);

    stream.pipe(res);
  }

  async deleteProfile(id: number): Promise<IResponse> {
    const existingUser = await this.userRepo.findById(id);

    if (!existingUser) {
      throw new BadRequestException('User not found');
    }

    const deletedUser = this.userRepo.delete(existingUser.id);

    if (!deletedUser) {
      throw new InternalServerErrorException('Deleting user is failed');
    }

    return { message: 'ok' };
  }
}
