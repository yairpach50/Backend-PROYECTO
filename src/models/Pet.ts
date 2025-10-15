// models/Pet.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db_pets";
import { Owner } from "./Owner";
import { Appointment } from "./Appointment";
import { MedicalHistory } from "./MedicalHistory";
import { Procedure } from "./Procedure";
import { Laboratory } from "./Laboratory";
import { VaccineApplication } from "./VaccineApplication";

export class Pet extends Model {
  public id!: number;
  public name!: string;
  public birth_date!: Date;
  public type!: string;
  public color!: string;
  public owner_id!: number;
  public status!: "activo" | "inactivo";
  public updated_at!: Date;
}

export interface PetI {
  id?: number;
  name: string;
  birth_date: Date;
  type: string;
  color: string;
  owner_id: number;
  status?: "activo" | "inactivo";
  updated_at?: Date;
}

Pet.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    birth_date: { type: DataTypes.DATE, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    color: { type: DataTypes.STRING, allowNull: false },
    owner_id: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM("activo", "inactivo"), defaultValue: "activo" },
  },
  { tableName: "pets", sequelize, timestamps: true, updatedAt: "updated_at", createdAt: false }
);


Pet.belongsTo(Owner, { foreignKey: "owner_id", targetKey: "id" });
Owner.hasMany(Pet, { foreignKey: "owner_id", sourceKey: "id" });

Pet.hasMany(Appointment, { foreignKey: "pet_id", sourceKey: "id" });
Appointment.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });

Pet.hasMany(MedicalHistory, { foreignKey: "pet_id", sourceKey: "id" });
MedicalHistory.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });

Pet.hasMany(Procedure, { foreignKey: "pet_id", sourceKey: "id" });
Procedure.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });

Pet.hasMany(Laboratory, { foreignKey: "pet_id", sourceKey: "id" });
Laboratory.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });

Pet.hasMany(VaccineApplication, { foreignKey: "pet_id", sourceKey: "id" });
VaccineApplication.belongsTo(Pet, { foreignKey: "pet_id", targetKey: "id" });
