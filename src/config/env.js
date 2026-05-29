import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(4000),
  API_PREFIX: Joi.string().default('/api'),
  APP_NAME: Joi.string().default('SaaS Backend'),
  APP_URL: Joi.string().uri().default('http://localhost:4000'),
  CLIENT_URL: Joi.string().uri().default('http://localhost:3000'),
  MONGODB_URI: Joi.string().uri().required(),
  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
  REDIS_PASSWORD: Joi.string().allow('', null),
  JWT_SECRET: Joi.string().required(),
  JWT_REFRESH_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('30d'),
  AWS_REGION: Joi.string().default('us-east-1'),
  AWS_ACCESS_KEY_ID: Joi.string().allow('', null),
  AWS_SECRET_ACCESS_KEY: Joi.string().allow('', null),
  AWS_S3_BUCKET: Joi.string().allow('', null),
  FIREBASE_PROJECT_ID: Joi.string().allow('', null),
  FIREBASE_CLIENT_EMAIL: Joi.string().allow('', null),
  FIREBASE_PRIVATE_KEY: Joi.string().allow('', null),
  SMTP_HOST: Joi.string().allow('', null),
  SMTP_PORT: Joi.number().default(587),
  SMTP_SECURE: Joi.boolean().truthy('true').falsy('false').default(false),
  SMTP_USER: Joi.string().allow('', null),
  SMTP_PASSWORD: Joi.string().allow('', null),
  MAIL_FROM: Joi.string().default('no-reply@example.com'),
  RATE_LIMIT_POINTS: Joi.number().default(120),
  RATE_LIMIT_DURATION: Joi.number().default(60),
  LOG_LEVEL: Joi.string().default('info'),
})
  .unknown(true)
  .required();

const { value: validatedEnv, error } = envSchema.validate(process.env, {
  abortEarly: false,
  allowUnknown: true,
  stripUnknown: true,
});

if (error) {
  throw new Error(`Environment validation error: ${error.message}`);
}

export const env = {
  nodeEnv: validatedEnv.NODE_ENV,
  isProduction: validatedEnv.NODE_ENV === 'production',
  port: validatedEnv.PORT,
  apiPrefix: validatedEnv.API_PREFIX,
  appName: validatedEnv.APP_NAME,
  appUrl: validatedEnv.APP_URL,
  clientUrl: validatedEnv.CLIENT_URL,
  mongodbUri: validatedEnv.MONGODB_URI,
  redis: {
    host: validatedEnv.REDIS_HOST,
    port: validatedEnv.REDIS_PORT,
    password: validatedEnv.REDIS_PASSWORD || undefined,
  },
  jwt: {
    secret: validatedEnv.JWT_SECRET,
    expiresIn: validatedEnv.JWT_EXPIRES_IN,
    refreshSecret: validatedEnv.JWT_REFRESH_SECRET,
    refreshExpiresIn: validatedEnv.JWT_REFRESH_EXPIRES_IN,
  },
  aws: {
    region: validatedEnv.AWS_REGION,
    accessKeyId: validatedEnv.AWS_ACCESS_KEY_ID || undefined,
    secretAccessKey: validatedEnv.AWS_SECRET_ACCESS_KEY || undefined,
    bucket: validatedEnv.AWS_S3_BUCKET || undefined,
  },
  firebase: {
    projectId: validatedEnv.FIREBASE_PROJECT_ID || undefined,
    clientEmail: validatedEnv.FIREBASE_CLIENT_EMAIL || undefined,
    privateKey: validatedEnv.FIREBASE_PRIVATE_KEY
      ? validatedEnv.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      : undefined,
  },
  mailer: {
    host: validatedEnv.SMTP_HOST || undefined,
    port: validatedEnv.SMTP_PORT,
    secure: validatedEnv.SMTP_SECURE,
    user: validatedEnv.SMTP_USER || undefined,
    password: validatedEnv.SMTP_PASSWORD || undefined,
    from: validatedEnv.MAIL_FROM,
  },
  rateLimit: {
    points: validatedEnv.RATE_LIMIT_POINTS,
    duration: validatedEnv.RATE_LIMIT_DURATION,
  },
  logLevel: validatedEnv.LOG_LEVEL,
};
