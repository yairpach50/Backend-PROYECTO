// models/Payment.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";

export class Payment extends Model {
  public id!: number;
  public appointment_id!: number;
  public amount!: number;
  public method!: "efectivo" | "tarjeta" | "transferencia";
  public date!: Date;
  public status!: "pagado" | "pendiente" | "cancelado";
  public created_at!: Date;
  public updated_at!: Date;
}

export interface PaymentI {
  id?: number;
  appointment_id: number;
  amount: number;
  method: "efectivo" | "tarjeta" | "transferencia";
  date: Date;
  status?: "pagado" | "pendiente" | "cancelado";
  created_at?: Date;
  updated_at?: Date;
}

Payment.init(
  {
    appointment_id: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.BIGINT, allowNull: false },
    method: { type: DataTypes.ENUM("efectivo","tarjeta","transferencia"), allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM("pagado","pendiente","cancelado"), defaultValue: "pendiente" },
  },
  { tableName: "payments", sequelize, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

import { Appointment } from "./Appointment";

Payment.belongsTo(Appointment, { foreignKey: "appointment_id", targetKey: "id" });
Appointment.hasOne(Payment, { foreignKey: "appointment_id", sourceKey: "id" });
