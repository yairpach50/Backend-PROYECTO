// models/Owner.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";
import { Pet } from "./Pet";

export class Owner extends Model {
  public id!: number;
  public name!: string;
  public phone!: string;
  public email!: string;
  public status!: "activo" | "inactivo";
  public updated_at!: Date;
}

export interface OwnerI {
  id?: number;
  name: string;
  phone: string;
  email: string;
  status?: "activo" | "inactivo";
  updated_at?: Date;
}

Owner.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    status: { type: DataTypes.ENUM("activo", "inactivo"), defaultValue: "activo" },
  },
  { tableName: "owners", sequelize, timestamps: true, updatedAt: "updated_at", createdAt: false }
);

Owner.hasMany(Pet, { foreignKey: "owner_id", sourceKey: "id" });
Pet.belongsTo(Owner, { foreignKey: "owner_id", targetKey: "id" });