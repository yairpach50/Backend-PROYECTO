import { Application } from "express";
import { OwnerController } from '../controllers/Owner.controller';

export class OwnerRoutes {
  public ownerController: OwnerController = new OwnerController();

  public routes(app: Application): void {
    // Rutas CRUD para propietarios
    app.route("/api/owners").get(this.ownerController.getAllOwners);
    app.route("/api/owners").post(this.ownerController.createOwner);
    app.route("/api/owners/:id").get(this.ownerController.getOwnerById);
    app.route("/api/owners/:id").put(this.ownerController.updateOwner);
    app.route("/api/owners/:id").delete(this.ownerController.deleteOwner);
    
    // Ruta para desactivar un propietario (cambiar status a inactivo)
    app.route("/api/owners/:id/deactivate").patch(this.ownerController.deactivateOwner);
  }
}