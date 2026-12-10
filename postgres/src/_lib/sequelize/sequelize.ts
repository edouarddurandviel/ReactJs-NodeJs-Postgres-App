import { ValidationError, UniqueConstraintError } from "sequelize";
import sequelize from "@src/models";

const postgres = sequelize.instance();

export const checkConnection = async () => {
  try {
    await postgres.authenticate();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const forceSynchronization = async (args: any) => {
  try {
    await postgres.sync(args);
  } catch (error) {
    console.error(error);
  }
};

export const poolConnection = async () => {
  return postgres.poolConnection();
};

export const getConnection = async (query: string, bindParams: any[]) => {
  const conn = await postgres.getConnection();

  return async () => {
    await conn.query(query, bindParams);
    postgres.releaseConnection(conn);
  };
};

export const closeSequelizeConnection = async () => {
  if (postgres) {
    await postgres.close();
  }
};

export const getDatabase = async () => {
  return postgres;
};

export const sequelizeError = (err: any) => {
  if (err instanceof ValidationError) {
    return {
      message: "Validation error",
      errors: err.errors.map(e => e.message)
    };
  } else if (err instanceof UniqueConstraintError) {
    return {
      message: "Duplicate value",
      errors: err.errors.map(e => e.message)
    };
  } else
    return {
      message: "Internal server error",
      error: err.message
    };
};
