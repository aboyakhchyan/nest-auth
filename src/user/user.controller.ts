import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Res,
  UploadedFile,
} from '@nestjs/common';
import { UserService } from './user.service';
import { ApiOkResponse } from '@nestjs/swagger';
import { ProfileDto } from './dto/profile.dto';
import { ApiCommonException, Auth } from '@common/decorators/method';
import { User } from '@common/decorators/parameter';
import { IUser } from 'auth/interfaces/user.interface';
import { ProfilePictureValidationPipe } from '@common/pipes/profile-picure.pipe';
import { Upload } from '@common/decorators/parameter';
import { Response } from 'express';
import { IResponse } from 'auth/interfaces/auth.interface';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('@me')
  @HttpCode(HttpStatus.OK)
  @Auth('jwt')
  @ApiOkResponse({ type: ProfileDto })
  @ApiCommonException()
  async profile(@User('id') id: number): Promise<IUser> {
    return this.userService.findUser(id);
  }

  @Get('all')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse()
  @ApiCommonException()
  async findUsers() {
    return this.userService.findUsers();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse()
  @ApiCommonException()
  async findUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findUser(id);
  }

  @Patch('@me/update')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOkResponse()
  @ApiCommonException()
  async updateProfile() {}

  @Patch('@me/upload/picture')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOkResponse()
  @ApiCommonException()
  @Auth('jwt')
  @Upload('file')
  async uploadProfilePicture(
    @UploadedFile(ProfilePictureValidationPipe)
    file: Express.Multer.File,
    @User('id', ParseIntPipe) id: number,
  ) {
    return this.userService.uploadProfilePicture(file, id);
  }

  @Get('download/picture/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse()
  @ApiCommonException()
  async downloadUserPicture(
    @Res() res: Response,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.userService.downloadUserPicture(res, id);
  }

  @Delete('@me/delete')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse()
  @ApiCommonException()
  @Auth('jwt')
  async deleteProfle(@User('id', ParseIntPipe) id: number): Promise<IResponse> {
    return this.userService.deleteProfile(id);
  }
}
