import * as Joi from 'joi';

export const validationSchema = Joi.object({
  CLIENT_URI: Joi.string().uri().required(),

  API_PORT: Joi.number().port().required(),
  API_HOST: Joi.string().hostname().required(),
  API_PREFIX: Joi.string().default('api'),

  DB_PORT: Joi.number().port().required(),
  DB_HOST: Joi.string().hostname().required(),
  DB_NAME: Joi.string().required(),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),

  MONGO_URI: Joi.string().uri().required(),
  MONGO_DB: Joi.string().required(),

  ACCESS_TOKEN: Joi.string().required(),
  ACCESS_TTL: Joi.string()
    .pattern(/^\d+[smhd]$/)
    .required(),

  REFRESH_TOKEN: Joi.string().required(),
  REFRESH_TTL: Joi.string()
    .pattern(/^\d+[smhd]$/)
    .required(),

  COOKIE_DOMAIN: Joi.string().hostname().required(),

  REDIS_URI: Joi.string().uri().required(),

  DATABASE_URL: Joi.string().uri().required(),

  SMTP_USER: Joi.string().email().required(),
  SMTP_PASS: Joi.string().required(),
  SMTP_PORT: Joi.number().port().required(),
  SMTP_HOST: Joi.string().hostname().required(),

  NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
});
