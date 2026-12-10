import config from "@src/_config/config";
import { Client, ClientOptions } from "minio";



// const configfile = (await import("../config/minio.json", { with: { type: "json" } })).default;

let inst: Client

const minioService = {
  sync: async () => {
    if(inst) return;
   
    type MinioEnv = keyof typeof config.minio;
    const env = (process.env.NODE_ENV || 'docker') as MinioEnv;
    const options = config.minio[env] as ClientOptions;

    inst = new Client(options);
    const exists = await inst.bucketExists("companies");
    if (!exists) {
      await inst.makeBucket("companies");
    }

    return inst;

  },
  inst: () => {
    return inst;

  }
};

export default minioService
