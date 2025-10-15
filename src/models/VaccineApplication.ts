// models/VaccineApplication.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class VaccineApplication extends Model {
  public id!: number;
  public pet_id!: number;
  public vaccine_id!: number;
  public date!: Date;
  public dose!: string;
  public status!: "aplicada" | "pendiente";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface VaccineApplicationI {
  id?: number;
  pet_id: number;
  vaccine_id: number;
  date: Date;
  dose: string;
  status?: "aplicada" | "pendiente";
  created_at?: Date;
  updated_at?: Date;
}

VaccineApplication.init(
  {
    pet_id: { type: DataTypes.INTEGER, allowNull: false },
    vaccine_id: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    dose: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("aplicada","pendiente"), defaultValue: "pendiente" },
  },
  { tableName: "vaccine_applications", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Pet } from "./Pet";
import { Vaccine } from "./Vaccine";

VaccineApplication.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
Pet.hasMany(VaccineApplication, { foreignKey: "pet_id", sourceKey: "id" });

VaccineApplication.belongsTo(Vaccine, { foreignKey: "vaccine_id", targetKey: "id" });
Vaccine.hasMany(VaccineApplication, { foreignKey: "vaccine_id", sourceKey: "id" });
