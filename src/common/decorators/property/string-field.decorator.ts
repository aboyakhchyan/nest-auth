import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

interface IOptions {
  required?: boolean;
  type?: Function | [Function];
  description?: string;
  example?: any;
}

const StringField = (options: IOptions = {}) => {
  const { required = true } = options;
  return applyDecorators(
    ApiProperty({ required, ...options }),
    IsString(),
    ...(required ? [] : [IsNotEmpty()]),
  );
};

export default StringField;
