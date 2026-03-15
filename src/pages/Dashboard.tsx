import { useEffect, useState } from "react";
import type { ServiceOrder } from "../types/ServiceOrder";
import { api } from "../services/api"

export function Dashboard() {
    const [serviceOrders, setServiceOrders] = useState<ServiceOrder[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchServiceOrders() {
        try {
            const response = await api.get("/api/service-orders")
            setServiceOrders(response.data.data)
        } catch (error) {
            console.error("Erro no fetch do service-orders:", error)
        } finally {
            setLoading(false)
        }
        }

        fetchServiceOrders()
    }, []);

    if (loading) {
        return <p>Loading...</p>
    }

    return(
        <div>
            <h2>Dashboard</h2>

            {serviceOrders.map((order) => (
                <div key={order.id}>
                    <p>Device: {order.device}</p>
                    <p>Issue: {order.issue}</p>
                    <p>Status: {order.status}</p>
                </div>
            ))}
        </div>
    );
}