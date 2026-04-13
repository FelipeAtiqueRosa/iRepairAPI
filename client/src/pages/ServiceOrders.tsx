import { useEffect, useState } from "react";
import type { ServiceOrder } from "../types/ServiceOrder";
import { api } from "../services/api";
import type { Client } from "../types/Client";

export function ServiceOrders() {
    const [orders, setOrders] = useState<ServiceOrder[]>([])
    const [loading, setLoading] = useState(true)
    const [clients, setClients] = useState<Client[]>([])
    const [form, setForm] = useState({
        clientId: "",
        device: "",
        issue: "",
        status: "open"
    })

    async function fetchOrders() {
        try{
            const response = await api.get("/api/service-orders")
            setOrders(response.data)
        } catch(error) {
            console.error("Erro ao buscar ordens:", error)
        } finally {
            setLoading(false)
        }
    }

    async function fetchClients() {
        try{
            const response = await api.get("/api/clients")
            setClients(response.data)
        } catch(error) {
            console.error("Erro ao buscar cliente", error)
        }
    }

    useEffect(() => {
        fetchOrders()
        fetchClients()
    }, [])

    if (loading) {
        return <p>Loading...</p>
    }

    async function handleDelete(id: number) {
        try {
            await api.delete(`/api/service-orders/${id}`)
            fetchOrders()
        } catch (error) {
            console.error("Erro ao deletar ordem:", error)
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        try{
            await api.post("/api/service-orders", {
                clientId: Number(form.clientId),
                device: form.device,
                issue: form.issue,
                status: "open",
            })
            fetchOrders()
            setForm({
                clientId: "",
                device: "",
                issue: "",
                status: "open",
            })
        } catch(error) {
            console.error("Erro ao criar ordem", error)
        }
    }

    return(
        <div className="bg-slate-800 min-h-screen p-10">

            <form onSubmit={handleSubmit} className="flex justify-center gap-10">
                <select
                    value={form.clientId}
                    className="bg-white text-2xl rounded-lg text-center border-2"
                    onChange={(e) =>
                    setForm({ ...form, clientId: e.target.value})
                    }
                >
                    <option value="">Selecione um cliente</option>

                    {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                        {client.name}
                    </option>
                    ))}
                </select>

                <input
                    placeholder="Device"
                    value={form.device}
                    className="bg-white text-2xl rounded-lg text-center border-2"
                    onChange={(e) =>
                    setForm({ ...form, device: e.target.value })
                    }
                />

                <input
                    placeholder="Issue"
                    value={form.issue}
                    className="bg-white text-2xl rounded-lg text-center border-2"
                    onChange={(e) =>
                    setForm({ ...form, issue: e.target.value })
                    }
                />

                <button type="submit" 
                className="bg-white text-gray-500 px-6 py-2 rounded-md hover:bg-emerald-400"
                >
                    Create
                </button>
            </form>
            
            <h2 className="text-3xl text-white font-bold mb-6">Service Orders</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((order) => (
                    <div key={order.id} 
                    className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between">
                        <p className="font-semibold">Dispositivo: {order.device}</p>
                        <p className="font-semibold">Defeito: {order.issue}</p>
                        <p className="font-semibold">Status: {order.status}</p>
                        <button
                        onClick={() => handleDelete(order.id)}
                        className="mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
                        >
                        Deletar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}