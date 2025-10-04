import { StringField } from "@common/decorators";
import { IsEmail, Length } from "class-validator";

export class LoginUserRequestDto {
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
}
