import "dotenv/config";
import Joi from "joi";
import {
  downloadsSchema,
  googleSchema,
  minioSchema,
  postgresSchema,
  remoteSchema,
  secretSchema,
  serverSchema,
  wsSchema
} from "./schemas";
import { ClientOptions } from "minio";

// Validation
export const postgresValidate = postgresSchema.validate({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  db: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PW
});

export const googleValidate = googleSchema.validate({
  bucket: process.env.GOOGLE_CLOUD_STORAGE
});

export const minioDockerValidate = minioSchema.validate({
  port: process.env.MINIO_PORT,
  endPoint: process.env.MINIO_ENDPOINT,
  accessKey: process.env.MINIO_ACCESS_KEY,
  secretKey: process.env.MINIO_SECRET_KEY,
  useSSL: process.env.MINIO_USE_SSL
}) as Joi.ValidationResult<ClientOptions>;

export const ninioDevValidate = minioSchema.validate({
  endPoint: process.env.DEV_MINIO_ENDPOINT!,
  port: process.env.DEV_MINIO_PORT,
  accessKey: process.env.DEV_MINIO_ACCESS_KEY,
  secretKey: process.env.DEV_MINIO_SECRET_KEY,
  useSSL: process.env.DEV_MINIO_USE_SSL
}) as Joi.ValidationResult<ClientOptions>;

export const socketValidate = wsSchema.validate({
  domain: process.env.WS_DOMAIN
});

export const remoteValidate = remoteSchema.validate({
  domains: process.env.PUBLIC_AUTHORIZED_DOMAINS
});

export const downloadsValidate = downloadsSchema.validate({
  domains: process.env.DOWNLOAD_AUTHORIZED_DOMAINS
});

export const serverValidated = serverSchema.validate({
  origin: process.env.REACT_API_PORT,
  domain: process.env.DOMAIN_URL,
  apiPort: process.env.PORT,
  wsDomain: process.env.WS_DOMAIN,
  nodeEnv: process.env.NODE_ENV 
});

export const secretValidated = secretSchema.validate({
  secret: process.env.ENV_SECRET
});
