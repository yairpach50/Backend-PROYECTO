// models/Laboratory.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Laboratory extends Model {
  public id!: number;
  public pet_id!: number;
  public test_name!: string;
  public result!: string;
  public date!: Date;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface LaboratoryI {
  id?: number;
  pet_id: number;
  test_name: string;
  result: string;
  date: Date;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

Laboratory.init(
  {
    pet_id: { type: DataTypes.INTEGER, allowNull: false },
    test_name: { type: DataTypes.STRING, allowNull: false },
    result: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" },
  },
  { tableName: "laboratories", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Pet } from "./Pet";

Laboratory.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
Pet.hasMany(Laboratory, { foreignKey: "pet_id", sourceKey: "id" });
