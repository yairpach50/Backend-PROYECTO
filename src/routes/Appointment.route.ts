import { Application } from "express";
import { AppointmentController } from '../controllers/Appointment.controller';

export class AppointmentRoutes {
  public appointmentController: AppointmentController = new AppointmentController();

  public routes(app: Application): void {
    // Rutas CRUD para citas
    app.route("/api/appointments").get(this.appointmentController.getAllAppointments);
    app.route("/api/appointments").post(this.appointmentController.createAppointment);
    app.route("/api/appointments/:id").get(this.appointmentController.getAppointmentById);
    app.route("/api/appointments/:id").put(this.appointmentController.updateAppointment);
    app.route("/api/appointments/:id").delete(this.appointmentController.deleteAppointment);
    
    // Ruta para cancelar una cita (actualización de estado)
    app.route("/api/appointments/:id/cancel").patch(this.appointmentController.cancelAppointment);
  }
}