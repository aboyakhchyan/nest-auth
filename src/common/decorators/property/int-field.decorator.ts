import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

interface IOptions {
  required?: boolean;
  type?: Function | [Function];
  description?: string;
  example?: any;
}

const IntField = (options: IOptions = {}) => {
  const { required = true } = options;
  return applyDecorators(
    ApiProperty({ required, ...options }),
    IsInt(),
    ...(required ? [] : [IsNotEmpty()]),
  );
};

export default IntField;
