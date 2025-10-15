// models/MedicalHistory.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class MedicalHistory extends Model {
  public id!: number;
  public pet_id!: number;
  public description!: string;
  public date!: Date;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface MedicalHistoryI {
  id?: number;
  pet_id: number;
  description: string;
  date: Date;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

MedicalHistory.init(
  {
    pet_id: { type: DataTypes.INTEGER, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" },
  },
  { tableName: "medical_histories", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Pet } from "./Pet";

MedicalHistory.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
Pet.hasMany(MedicalHistory, { foreignKey: "pet_id", sourceKey: "id" });
