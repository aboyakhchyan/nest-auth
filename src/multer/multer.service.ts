import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MulterService {
  private readonly PATH_DIR = join(process.cwd(), 'public/');

  constructor() {
    this.ensureUploadDir();
  }

  private ensureUploadDir() {
    if (!existsSync(this.PATH_DIR)) {
      mkdirSync(this.PATH_DIR, { recursive: true });
    }
  }

  async save(file: Express.Multer.File): Promise<string> {
    try {
      const filename = `${uuidv4()}.webp`;
      const filePath = `${this.PATH_DIR}${filename}`;

      const webpBuffer = await sharp(file.buffer)
        .webp({quality: 80})
        .toBuffer();

      writeFileSync(filePath, webpBuffer);

      return filename;
    } catch {
      throw new InternalServerErrorException('Error while saving the file');
    }
  }

  delete(filename: string): boolean {
    try {
      if (existsSync(filename)) {
        unlinkSync(filename);
      }
      return true;
    } catch {
      throw new InternalServerErrorException('Error while deleting the file');
    }
  }
}
