import { minioDockerValidate, ninioDevValidate } from "@src/_joiSchemas/env";

export default {
  postgres: {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    db: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD
  },
  google: {
    bucket: process.env.GOOGLE_CLOUD_STORAGE
  },
  minio: {
    development: ninioDevValidate.value,
    docker: minioDockerValidate.value,
  },
  socket: {
    domain: process.env.WS_DOMAIN
  },
  remote: {
    domains: process.env.PUBLIC_AUTHORIZED_DOMAINS
  },
  downloads: {
    domains: process.env.DOWNLOAD_AUTHORIZED_DOMAINS
  }
};
