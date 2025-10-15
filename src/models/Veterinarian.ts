// models/Veterinarian.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Veterinarian extends Model {
  public id!: number;
  public name!: string;
  public specialty!: string;
  public phone!: string;
  public email!: string;
  public status!: "activo" | "inactivo";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface VeterinarianI {
  id?: number;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  status?: "activo" | "inactivo";
  created_at?: Date;
  updated_at?: Date;
}

Veterinarian.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    specialty: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    status: { type: DataTypes.ENUM("activo", "inactivo"), defaultValue: "activo" },
  },
  { tableName: "veterinarians", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Appointment } from "./Appointment";

Veterinarian.hasMany(Appointment, { foreignKey: "veterinarian_id", sourceKey: "id" });
Appointment.belongsTo(Veterinarian, { foreignKey: "veterinarian_id", targetKey: "id" });

