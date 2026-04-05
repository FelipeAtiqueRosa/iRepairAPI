import { Request, Response } from "express";
import { ClientService } from "./clients.service";

const service = new ClientService();

export class ClientController {

    async createClient(req: Request, res: Response){
        const name = req.body.name;
        const phone = req.body.phone;
        const email = req.body.email;

        const cliente = await service.createClient(name, phone, email);
        return res.status(200).json(cliente);
    }

    async getAllClients(req: Request, res: Response){
        const clientes = await service.getAllClients();
        return res.status(200).json(clientes);
    }

    async getClient(req: Request, res: Response){
        const id = Number(req.params.id);
        const cliente = await service.getClient(id);
        return res.status(200).json(cliente);
    }

    async updateClient(req: Request, res: Response){
        const id = Number(req.params.id);
        const name = req.body.name;
        const phone = req.body.phone;
        const email = req.body.email;

        const cliente = await service.updateClient(id, name, phone, email);
        return res.status(200).json(cliente);
    }

    async deleteClient(req: Request, res: Response){
        const id = Number(req.params.id);
        const cliente = await service.deleteClient(id);
        return res.status(200).json(cliente);
    }
}