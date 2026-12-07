import dotenv from "dotenv";
// Demonstration code purpose only
export const isEnv = (origin: string) => {
  dotenv.config({ path: ".env" });
  const env = process.env.NODE_ENV;
  return env && env.toString().trim() === origin ? true : false;
};

export const isEcmaScript = (defined: string) => {
  dotenv.config({ path: ".env" });
  const env = process.env.ES_CONFIG;
  return (env && env.toString().trim()) === (defined.length && defined) ? true : false;
};
