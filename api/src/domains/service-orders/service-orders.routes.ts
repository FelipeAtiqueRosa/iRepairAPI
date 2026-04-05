import { Router } from "express";
import { ServiceOrderController } from "./service-orders.controller";

const serviceOrderRoutes = Router();
const controller = new ServiceOrderController();

serviceOrderRoutes.post("/", controller.createServiceOrder);
serviceOrderRoutes.get("/", controller.getAllServiceOrders);
serviceOrderRoutes.get("/:id", controller.getServiceOrder);
serviceOrderRoutes.put("/:id", controller.updateServiceOrder);
serviceOrderRoutes.delete("/:id", controller.deleteServiceOrder);

export default serviceOrderRoutes;