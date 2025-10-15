// models/RoleUser.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db_pets";
import { User } from "./User";
import { Role } from "./Role";

export class RoleUser extends Model {
  public id!: number;
  public role_id!: number;
  public user_id!: number;
  public is_active!: "ACTIVE" | "INACTIVE";
}

export interface RoleUserI {
  id?: number;
  role_id: number;
  user_id: number;
  is_active?: "ACTIVE" | "INACTIVE";
}

RoleUser.init(
  {
    role_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    is_active: { type: DataTypes.ENUM("ACTIVE","INACTIVE"), defaultValue: "ACTIVE" },
  },
  { tableName: "role_users", sequelize, timestamps: false }
);

// Relaciones
RoleUser.belongsTo(User, { foreignKey: 'user_id', targetKey: "id" });
User.hasMany(RoleUser, { foreignKey: 'user_id', sourceKey: "id" });

RoleUser.belongsTo(Role, { foreignKey: 'role_id', targetKey: "id" });
Role.hasMany(RoleUser, { foreignKey: 'role_id', sourceKey: "id" });
