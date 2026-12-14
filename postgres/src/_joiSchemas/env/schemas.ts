import Joi from "joi";

export const postgresSchema = Joi.object()
  .keys({
    host: Joi.string().default("localhost").required(),
    port: Joi.number().min(5432).max(5433).default(5432).required(),
    db: Joi.string().required(),
    user: Joi.string().required(),
    password: Joi.string().required()
  })
  .required();

export const minioSchema = Joi.object()
  .keys({
    port: Joi.number().min(9000).max(9001).default(9000).required(),
    endPoint: Joi.string().required(),
    accessKey: Joi.string().alphanum().length(20).required(),
    secretKey: Joi.string().alphanum().length(40).required(),
    useSSL: Joi.boolean().required()
  })
  .required();

export const googleSchema = Joi.string().length(10);
export const wsSchema = Joi.string().required();
export const remoteSchema = Joi.string().required();
export const downloadsSchema = Joi.string().required();
export const secretSchema = Joi.string().alphanum().length(32).required();

export const serverSchema = Joi.object()
  .keys({
    origin: Joi.number().required(),
    domain: Joi.string().required(),
    apiPort: Joi.number().required(),
    nodeEnv: Joi.string().required()
  })
  .required();
