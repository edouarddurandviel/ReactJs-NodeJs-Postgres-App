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
    bucket: process.env.BUCKET,
    port: process.env.MINIO_PORT,
    endPoint: process.env.MINIO_ENDPOINT,
    accessKey: process.env.MINIO_ACCESS_KEY,
    secretKey: process.env.MINIO_SECRET_KEY,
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
