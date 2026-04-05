import type { Status } from "./Status";

export type ServiceOrder = {
    id: number;
    client_id: number;
    device: string;
    issue: string;
    status: Status;
    created_at: string;
}

export type NewServiceOrder = {
    clientId: number;
    device: string;
    issue: string;
    status: Status;
}