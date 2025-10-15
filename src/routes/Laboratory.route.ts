import { Application } from "express";
import { LaboratoryController } from '../controllers/Laboratory.controller';

export class LaboratoryRoutes {
  public laboratoryController: LaboratoryController = new LaboratoryController();

  public routes(app: Application): void {
    // Rutas CRUD para laboratorios
    app.route("/api/laboratories").get(this.laboratoryController.getAllLaboratories);
    app.route("/api/laboratories").post(this.laboratoryController.createLaboratory);
    app.route("/api/laboratories/:id").get(this.laboratoryController.getLaboratoryById);
    app.route("/api/laboratories/:id").put(this.laboratoryController.updateLaboratory);
    app.route("/api/laboratories/:id").delete(this.laboratoryController.deleteLaboratory);
    
    // Ruta para desactivar un laboratorio (cambiar status a inactivo)
    app.route("/api/laboratories/:id/deactivate").patch(this.laboratoryController.deactivateLaboratory);
  }
}