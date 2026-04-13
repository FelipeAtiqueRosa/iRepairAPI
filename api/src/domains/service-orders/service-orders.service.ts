import prisma from "../../config/prismaClient";
import { AppError } from "../../utils/AppError";

export class ServiceOrderService{

    async createServiceOrder(client_id: number, device: string, issue: string){
        const client = await prisma.client.findUnique({ where: {id: client_id} });

        if(!client){
            throw new AppError("Cliente não encontrado", 404);
        }

        return await prisma.serviceOrder.create({ data: {
            client_id,
            device,
            issue,
        }
        })
    }

    async getAllServiceOrders(){
        return await prisma.serviceOrder.findMany();
    }

    async getServiceOrder(id: number){
        const serviceOrder = await prisma.serviceOrder.findUnique({ where : {id} });
        if (!serviceOrder){
            throw new AppError("Service Order não encontrado", 404);
        }
        return serviceOrder;
    }

    async updateServiceOrder(id: number, client_id: number, device: string, issue: string){
    const serviceOrder = await prisma.serviceOrder.findUnique({where: {id}});
    const client = await prisma.client.findUnique({ where: {id: client_id}});
        
        if(!serviceOrder){
            throw new AppError("Service Order não encontrado", 404);
        }

        if(!client){
            throw new AppError("Cliente não encontrado", 404);
        }

        return await prisma.serviceOrder.update({ where: {id}, data : {
            client_id,
            device,
            issue,
        }})
    }

    async deleteServiceOrder(id: number){
        const serviceOrder = await prisma.serviceOrder.findUnique({where: {id}});

        if(!serviceOrder){
            throw new AppError("Service Order não encontrado",404);
        }

        return await prisma.serviceOrder.delete({where: {id}});
    }
}