import { Application } from "express";
import { RoleController } from '../../controllers/authorization/Role.controller';

export class RoleRoutes {
  public roleController: RoleController = new RoleController();

  public routes(app: Application): void {
    // Rutas CRUD para roles
    app.route("/api/roles").get(this.roleController.getAllRoles);
    app.route("/api/roles").post(this.roleController.createRole);
    app.route("/api/roles/:id").get(this.roleController.getRoleById);
    app.route("/api/roles/:id").put(this.roleController.updateRole);
    app.route("/api/roles/:id").delete(this.roleController.deleteRole);
    
    // Ruta para eliminación lógica (marcar como inactivo)
    app.route("/api/roles/:id/deactivate").patch(this.roleController.deleteRoleAdv);
  }
}