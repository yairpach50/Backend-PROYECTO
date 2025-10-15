// models/Vaccine.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Vaccine extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
  public manufacturer!: string;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface VaccineI {
  id?: number;
  name: string;
  description: string;
  manufacturer: string;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

Vaccine.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    manufacturer: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" },
  },
  { tableName: "vaccines", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { VaccineApplication } from "./VaccineApplication";

Vaccine.hasMany(VaccineApplication, { foreignKey: "vaccine_id", sourceKey: "id" });
VaccineApplication.belongsTo(Vaccine, { foreignKey: "vaccine_id", targetKey: "id" });
