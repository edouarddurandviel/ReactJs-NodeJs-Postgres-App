import {
  Model,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  Sequelize,
  ForeignKey
} from "sequelize";
import { User } from "./user";

export class Rights extends Model<InferAttributes<Rights>, InferCreationAttributes<Rights>> {
  declare id: CreationOptional<number>;
  declare content: object;
  declare User_Id: ForeignKey<User["id"]>;

  static associate(db: any) {
    Rights.belongsTo(db.User, {
      foreignKey: "User_Id",
      as: "userRights"
    });
  }
}

export const initRights = (sequelize: Sequelize) => {
  Rights.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      User_Id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "Users",
          key: "id"
        },
        onDelete: "CASCADE"
      },
      content: {
        type: DataTypes.JSONB,
        allowNull: false
      }
    },
    {
      sequelize,
      tableName: "Rights",
      timestamps: true
    }
  );

  return Rights;
};
