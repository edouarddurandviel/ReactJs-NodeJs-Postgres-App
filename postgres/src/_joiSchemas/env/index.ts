import {
  downloadsSchema,
  googleSchema,
  minioSchema,
  postgresSchema,
  remoteSchema,
  serverSchema,
  wsSchema
} from "./schemas";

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

export const minioValidate = minioSchema.validate({
  test: process.env.BUCKET,
  port: process.env.MINIO_PORT,
  endPoint: process.env.MINIO_ENDPOINT,
  accessKey: process.env.MINIO_ACCESS_KEY,
  secretKey: process.env.MINIO_SECRET_KEY,
  bucket: process.env.BUCKET
});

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
  wsDomain: process.env.WS_DOMAIN
});
