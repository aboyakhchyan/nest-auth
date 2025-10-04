import { IntField, StringField } from "@common/decorators";
import { ApiProperty } from "@nestjs/swagger";
import { UserRole } from "auth/interfaces/user.interface";
import { IsBoolean, IsEmail, IsNumber, IsOptional, IsString, Length } from "class-validator";

export class ProfileDto {
  @StringField({
    type: String,
    description: 'Name of the user',
    example: 'john_doe',
    required: false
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
  @IsString()
  role: UserRole;
}