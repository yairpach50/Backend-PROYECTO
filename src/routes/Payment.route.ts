import { Application } from "express";
import { PaymentController } from '../controllers/Payment.controller';

export class PaymentRoutes {
  public paymentController: PaymentController = new PaymentController();

  public routes(app: Application): void {
    // Rutas CRUD para pagos
    app.route("/api/payments").get(this.paymentController.getAllPayments);
    app.route("/api/payments").post(this.paymentController.createPayment);
    app.route("/api/payments/:id").get(this.paymentController.getPaymentById);
    app.route("/api/payments/:id").put(this.paymentController.updatePayment);
    app.route("/api/payments/:id").delete(this.paymentController.deletePayment);
    
    // Ruta para cancelar un pago (cambiar status a cancelado)
    app.route("/api/payments/:id/cancel").patch(this.paymentController.cancelPayment);
  }
}