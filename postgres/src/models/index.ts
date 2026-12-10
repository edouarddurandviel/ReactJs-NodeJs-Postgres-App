import "dotenv/config";
import { Sequelize } from "sequelize";
import process from "process";
import cls from "cls-hooked";
import { isEnv } from "@src/_utils/isEnv";
import { Company, initCompany } from "./company";
import { CompanyAddress, initCompanyAddress } from "./companyaddress";
import { initRights, Rights } from "./rights";
import { initToken, Token } from "./token";
import { initUser, User } from "./user";

let db: {
  sequelize?: Sequelize;
  Sequelize?: typeof Sequelize;
  [key: string]: any;
} = {};

export default {
  sync: async () => {
    if (db.sequelize) return db;

    const isDev = isEnv("production");

    const configfile = (await import("../config/config.json", { with: { type: "json" } })).default;
    type Environment = keyof typeof configfile;

    const env: Environment | string = process.env.NODE_ENV || "docker";

    const config: any = configfile[env as Environment];

    const namespace = cls.createNamespace("my-namesapace");
    Sequelize.useCLS(namespace);

    const sequelize = new Sequelize(config.database, config.username, config.password, config);

    if (sequelize) sequelize.authenticate();
    sequelize.sync();

    // initialize models
    initUser(sequelize);
    initToken(sequelize);
    initRights(sequelize);
    initCompany(sequelize);
    initCompanyAddress(sequelize);

    // assign models to db
    Object.assign(db, {
      User,
      Rights,
      Token,
      Company,
      CompanyAddress
    });

    // associate relations
    Object.keys(db).forEach((modelName: any) => {
      if (typeof db[modelName].associate === "function") {
        db[modelName].associate(db);
      }
    });

    if (isDev) {
      for (const [name, model] of Object.entries(db)) {
        console.info(`${name} associations:`, Object.keys(model.associations));
      }
    }

    if (db.sequelize) return;

    db.sequelize = sequelize;
    db.Sequelize = Sequelize;

    return db;
  },

  instance: () => {
    return db;
  }
};
