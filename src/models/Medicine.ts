// models/Medicine.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Medicine extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
  public stock!: number;
  public price!: number;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface MedicineI {
  id?: number;
  name: string;
  description: string;
  stock: number;
  price: number;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

Medicine.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    stock: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.BIGINT, allowNull: false },
    status: { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" },
  },
  { tableName: "medicines", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Prescription } from "./Prescription";

Medicine.hasMany(Prescription, { foreignKey: "medicine_id", sourceKey: "id" });
Prescription.belongsTo(Medicine, { foreignKey: "medicine_id", targetKey: "id" });
