import { Router } from "express";
import { ClientController } from "./clients.controller";

const clienteRoutes = Router();
const controller = new ClientController();

clienteRoutes.post("/", controller.createClient);
clienteRoutes.get("/", controller.getAllClients);
clienteRoutes.get("/:id", controller.getClient);
clienteRoutes.put("/:id", controller.updateClient);
clienteRoutes.delete("/:id", controller.deleteClient);

export default clienteRoutes;