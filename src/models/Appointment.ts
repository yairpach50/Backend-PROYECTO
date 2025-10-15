// models/Appointment.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Appointment extends Model {
  public id!: number;
  public pet_id!: number;
  public veterinarian_id!: number;
  public date!: Date;
  public reason!: string;
  public status!: "programado" | "completado" | "cancelado";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface AppointmentI {
  id?: number;
  pet_id: number;
  veterinarian_id: number;
  date: Date;
  reason: string;
  status?: "programado" | "completado" | "cancelado";
  created_at?: Date;
  updated_at?: Date;
}

Appointment.init(
  {
    pet_id: { type: DataTypes.INTEGER, allowNull: false },
    veterinarian_id: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    reason: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("programado","completado","cancelado"), defaultValue: "programado" },
  },
  { tableName: "appointments", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Pet } from "./Pet";
import { Veterinarian } from "./Veterinarian";
import { Payment } from "./Payment";
import { Prescription } from "./Prescription";

Appointment.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
Pet.hasMany(Appointment, { foreignKey: "pet_id", sourceKey: "id" });

Appointment.belongsTo(Veterinarian, { foreignKey: "veterinarian_id", targetKey: "id" });
Veterinarian.hasMany(Appointment, { foreignKey: "veterinarian_id", sourceKey: "id" });

Appointment.hasOne(Payment, { foreignKey: "appointment_id", sourceKey: "id" });
Payment.belongsTo(Appointment, { foreignKey: "appointment_id", targetKey: "id" });

Appointment.hasMany(Prescription, { foreignKey: "appointment_id", sourceKey: "id" });
Prescription.belongsTo(Appointment, { foreignKey: "appointment_id", targetKey: "id" });
