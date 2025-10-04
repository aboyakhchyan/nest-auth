import { IntField, StringField } from '@common/decorators';
import { ApiProperty, OmitType } from '@nestjs/swagger';
import { IUser, UserRole } from 'auth/interfaces/user.interface';
import {
  IsOptional,
  IsString,
  Length,
  IsNumber,
  IsBoolean,
  IsEmail,
  IsEnum,
} from 'class-validator';

export class CreateUserRequestDto {
  @StringField({
    type: String,
    description: 'Name of the user',
    example: 'john_doe',
    required: false,
  })
  @Length(4, 15)
  name?: string;

  @StringField({
    type: String,
    description: 'Email address',
    example: 'john@example.com',
  })
  @IsEmail()
  email: string;

  @StringField({
    type: String,
    description: 'User password',
    example: 'securePassword123',
  })
  @Length(6, 30)
  password: string;

  @IntField({
    type: Number,
    description: 'User age',
    example: 25,
  })
  age: number;

  @ApiProperty({
    type: String,
    description: 'Picture URL',
    example: 'https://example.com/avatar.png',
    required: false,
  })
  @IsOptional()
  @IsString()
  picture?: string;

  @StringField({
    type: String,
    description: 'Country of residence',
    example: 'Armenia',
  })
  country: string;

  @StringField({
    type: String,
    description: 'Region of residence',
    example: 'Shirak',
  })
  region: string;

  @StringField({
    type: String,
    description: 'City of residence',
    example: 'Gyumri',
  })
  city: string;

  @ApiProperty({
    type: Number,
    description: 'Postal code',
    example: 1234,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  postalCode?: number;

  @ApiProperty({
    type: Boolean,
    description: 'Indicates if the user profile is private',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isPrivate?: boolean;

  @ApiProperty({
    enum: UserRole,
    description: 'Role of the user',
    example: UserRole.ADMIN,
  })
  @IsEnum(UserRole, { each: true })
  @IsString()
  role: UserRole;
}

export class CreatedUserResponseDto extends OmitType(CreateUserRequestDto, [
  'password',
  'role',
] as const) {
  @ApiProperty({
    enum: UserRole,
    description: 'Role of the user',
    example: UserRole.ADMIN,
  })

  @IsEnum(UserRole, { each: true })
  @IsString()
  roles: IUser[];
}
