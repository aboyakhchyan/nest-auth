export default () => ({
  api: {
    port: parseInt(process.env.API_PORT ?? '3000', 10),
    host: process.env.API_HOST ?? 'localhost',
    prefix: process.env.API_PREFIX,
  },
  db: {
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    name: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    user: process.env.DB_USER ?? 'postgres',
  },
  mongo: {
    uri: process.env.MONGO_URI,
    name: process.env.MONGO_DB
  },
  client: {
    uri: process.env.CLIENT_URI ?? 'http://localhost:3000',
  },
  redis: {
    uri: process.env.REDIS_URI,
  },
  jwt: {
    access: process.env.ACCESS_TOKEN,
    accessTtl: process.env.ACCESS_TTL,
    refresh: process.env.REFRESH_TOKEN,
    refreshTtl: process.env.REFRESH_TTL,
  },
  cookie: {
    domain: process.env.COOKIE_DOMAIN,
  },
  smtp: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    port: process.env.SMTP_PORT,
    host: process.env.SMTP_HOST,
  },
  nodeEnv: process.env.NODE_ENV ?? 'development',
});
