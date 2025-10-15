// models/Procedure.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Procedure extends Model {
  public id!: number;
  public pet_id!: number;
  public name!: string;
  public description!: string;
  public date!: Date;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface ProcedureI {
  id?: number;
  pet_id: number;
  name: string;
  description: string;
  date: Date;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

Procedure.init(
  {
    pet_id: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" },
  },
  { tableName: "procedures", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Pet } from "./Pet";

Procedure.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
Pet.hasMany(Procedure, { foreignKey: "pet_id", sourceKey: "id" });
