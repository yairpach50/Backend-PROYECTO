import { Application } from "express";
import { MedicalHistoryController } from '../controllers/MedicalHistory.controller';

export class MedicalHistoryRoutes {
  public medicalHistoryController: MedicalHistoryController = new MedicalHistoryController();

  public routes(app: Application): void {
    // Rutas CRUD para historiales médicos
    app.route("/api/medical-histories").get(this.medicalHistoryController.getAllHistories);
    app.route("/api/medical-histories").post(this.medicalHistoryController.createHistory);
    app.route("/api/medical-histories/:id").get(this.medicalHistoryController.getHistoryById);
    app.route("/api/medical-histories/:id").put(this.medicalHistoryController.updateHistory);
    app.route("/api/medical-histories/:id").delete(this.medicalHistoryController.deleteHistory);
    
    // Ruta para desactivar un historial médico (cambiar status a inactivo)
    app.route("/api/medical-histories/:id/deactivate").patch(this.medicalHistoryController.deactivateHistory);
  }
}