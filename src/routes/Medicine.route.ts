import { Application } from "express";
import { MedicineController } from '../controllers/Medicine.controller';

export class MedicineRoutes {
  public medicineController: MedicineController = new MedicineController();

  public routes(app: Application): void {
    // Rutas CRUD para medicamentos
    app.route("/api/medicines").get(this.medicineController.getAllMedicines);
    app.route("/api/medicines").post(this.medicineController.createMedicine);
    app.route("/api/medicines/:id").get(this.medicineController.getMedicineById);
    app.route("/api/medicines/:id").put(this.medicineController.updateMedicine);
    app.route("/api/medicines/:id").delete(this.medicineController.deleteMedicine);
    
    // Ruta para desactivar un medicamento (cambiar status a inactivo)
    app.route("/api/medicines/:id/deactivate").patch(this.medicineController.deactivateMedicine);
  }
}