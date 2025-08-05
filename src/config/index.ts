import dotenv from "dotenv";
import Joi from "joi";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), `.env`) });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid("production", "development").required(),
    PORT: Joi.number().default(8000),

    JWT_SECRET: Joi.string().required().description("JWT secret key"),
    JWT_ACCESS_EXPIRATION_MINUTES: Joi.string()
      .default("15m")
      .description("Access token expiration"),
    JWT_REFRESH_EXPIRATION_DAYS: Joi.string()
      .default("7d")
      .description("Refresh token expiration"),
    JWT_RESET_PASSWORD_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description("Reset password token expiration"),
    JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description("Verify email token expiration"),

    SMTP_SERVICE: Joi.string().default("Gmail"),
    SMTP_USERNAME: Joi.string().required().description("SMTP username"),
    SMTP_PASSWORD: Joi.string().required().description("SMTP password"),
    EMAIL_FROM: Joi.string()
      .email()
      .required()
      .description("Sender email address"),

    REDIS_HOST: Joi.string().required().description("Redis host"),
    REDIS_PORT: Joi.number().default(6379).description("Redis port"),
    REDIS_USERNAME: Joi.string().allow(""),
    REDIS_PASSWORD: Joi.string().allow(""),

    CLIENT_URL: Joi.string().uri().required().description("Client app URL"),
    DATABASE_URL: Joi.string()
      .uri()
      .required()
      .description("Database connection URL"),
  })
  .unknown();

const { value: envVars, error } = envVarsSchema
  .prefs({ errors: { label: "key" } })
  .validate(process.env);

if (error) {
  console.error(`❌ Config validation error:`);
  console.error(
    error.details.map((detail) => `  - ${detail.message}`).join("\n")
  );
  process.exit(1);
}

console.log("✓ Environment variables validated successfully");

export const envs = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  databaseUrl: envVars.DATABASE_URL,
  jwt: {
    secret: envVars.JWT_SECRET,
    accessExpirationMinutes: envVars.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: envVars.JWT_REFRESH_EXPIRATION_DAYS,
    resetPasswordExpirationMinutes:
      envVars.JWT_RESET_PASSWORD_EXPIRATION_MINUTES,
    verifyEmailExpirationMinutes: envVars.JWT_VERIFY_EMAIL_EXPIRATION_MINUTES,
  },
  email: {
    smtp: {
      service: envVars.SMTP_SERVICE,
      auth: {
        user: envVars.SMTP_USERNAME,
        pass: envVars.SMTP_PASSWORD,
      },
    },
    from: envVars.EMAIL_FROM,
  },
  redis: {
    host: envVars.REDIS_HOST,
    port: envVars.REDIS_PORT,
    username: envVars.REDIS_USERNAME,
    password: envVars.REDIS_PASSWORD,
  },
  clientUrl: envVars.CLIENT_URL,
};
