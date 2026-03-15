export type Client = {
    id: number;
    name: string;
    phone: number;
    email: string;
    created_at: string;
}

export type NewClient = {
    name: string;
    phone: number;
    email: string;
}