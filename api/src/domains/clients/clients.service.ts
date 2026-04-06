import prisma from "../../config/prismaClient";
import { AppError } from "../../utils/AppError";

export class ClientService {

    async createClient(name: string, phone: string, email: string){
        const newClient = await prisma.client.create({
            data: {
                name,
                phone,
                email,
            }
        })
        return newClient;
    }

    async getAllClients(){
        return await prisma.client.findMany();
    }

    async getClient(id: number){
        const client = await prisma.client.findUnique({ where: {id} });

        if (!client) {
            throw new AppError("Cliente não encontrado", 404);
        }

        return client;
    }

    async updateClient(id: number, name: string, phone: string, email: string){
        const client = await prisma.client.findUnique({ where: {id} });

        if (!client){
            throw new AppError("Cliente não encontrado", 404);
        }

        return await prisma.client.update({ where: {id}, data : {
            name,
            phone,
            email,
        }});
    }

    async deleteClient(id: number){
        const client = await prisma.client.findUnique({ where: {id} });

        if (!client){
            throw new AppError("Cliente não encontrado", 404);
        }
        
        return await prisma.client.delete({ where: {id}});
    }
}