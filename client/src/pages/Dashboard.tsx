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
                setServiceOrders(response.data)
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
        <div className="bg-slate-800 min-h-screen p-10 text-white">
            <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

            <div className="grid grid-cols-3 gap-6">
                {serviceOrders.map((order) => (
                    <div key={order.id}
                    className="bg-slate-200 text-black p-6 rounded-lg shadow-md">
                        <p>Device: {order.device}</p>
                        <p>Issue: {order.issue}</p>
                        <p>Status: {order.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}