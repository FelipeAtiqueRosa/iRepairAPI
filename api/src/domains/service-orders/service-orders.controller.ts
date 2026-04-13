import {Request, Response} from "express"
import { ServiceOrderService } from "./service-orders.service"

const service = new ServiceOrderService();

export class ServiceOrderController{

    async createServiceOrder(req: Request, res: Response){
        const {client_id, device, issue} = req.body;
        const newServiceOrder = await service.createServiceOrder(client_id, device, issue);
        return res.status(200).json(newServiceOrder);
    }

    async getAllServiceOrders(req: Request, res: Response){
        const serviceOrders = await service.getAllServiceOrders();
        return res.status(200).json(serviceOrders);
    }

    async getServiceOrder(req: Request, res: Response){
        const id = Number(req.params.id);
        const serviceOrder = await service.getServiceOrder(id);
        return res.status(200).json(serviceOrder);
    }

    async updateServiceOrder(req: Request, res: Response){
        const id = Number(req.params.id);
        const {client_id, device, issue} = req.body;
        const serviceOrder = await service.updateServiceOrder(id, client_id, device, issue);
        return res.status(200).json(serviceOrder);
    }

    async deleteServiceOrder(req: Request, res: Response){
        const id = Number(req.params.id);
        const serviceOrder = await service.deleteServiceOrder(id);
        return res.status(200).send();
    }
}