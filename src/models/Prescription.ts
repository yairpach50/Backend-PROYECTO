// models/Prescription.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Prescription extends Model {
  public id!: number;
  public appointment_id!: number;
  public medicine_id!: number;
  public dosage!: string;
  public duration!: string;
  public instructions!: string;
  public created_at!: Date;
  public updated_at!: Date;
}

export interface PrescriptionI {
  id?: number;
  appointment_id: number;
  medicine_id: number;
  dosage: string;
  duration: string;
  instructions: string;
  created_at?: Date;
  updated_at?: Date;
}

Prescription.init(
  {
    appointment_id: { type: DataTypes.INTEGER, allowNull: false },
    medicine_id: { type: DataTypes.INTEGER, allowNull: false },
    dosage: { type: DataTypes.STRING, allowNull: false },
    duration: { type: DataTypes.STRING, allowNull: false },
    instructions: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "prescriptions", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Appointment } from "./Appointment";
import { Medicine } from "./Medicine";

Prescription.belongsTo(Appointment, { foreignKey: "appointment_id", targetKey: "id" });
Appointment.hasMany(Prescription, { foreignKey: "appointment_id", sourceKey: "id" });

Prescription.belongsTo(Medicine, { foreignKey: "medicine_id", targetKey: "id" });
Medicine.hasMany(Prescription, { foreignKey: "medicine_id", sourceKey: "id" });
