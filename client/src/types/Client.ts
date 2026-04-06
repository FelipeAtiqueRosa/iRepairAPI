export type Client = {
    id: number;
    name: string;
    phone: string;
    email: string;
    created_at: string;
}

export type NewClient = {
    name: string;
    phone: string;
    email: string;
}