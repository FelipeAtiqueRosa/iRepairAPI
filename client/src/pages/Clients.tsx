import { useEffect, useState } from "react";
import type { Client } from "../types/Client";
import { api } from "../services/api";

export function Clients(){
    const [client, setClient] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);
    const [clientForm, setClientForm] = useState({
        name: "",
        phone: "",
        email: "",
    })
    
    async function fetchClients() {
        try {
            const response = await api.get("/api/clients")
            setClient(response.data)
        } catch (error) {
                console.error("Erro no fetch do clients:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchClients();
    }, []);
       

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!clientForm.name || !clientForm.phone || !clientForm.email) {
            alert("Preencha todos os campos")
            return
        }

        try{
            console.log(clientForm)
            await api.post("/api/clients", {
                name: clientForm.name,
                phone: clientForm.phone,
                email: clientForm.email,
            })

            fetchClients();

            setClientForm({
                name: "",
                phone: "",
                email: "",
            })
        } catch(error) {
            console.error(error)
        }
    }
    
    async function handleDelete(id: number) {
        try{
            await api.delete(`/api/clients/${id}`)
        
            fetchClients();
        } catch(error) {
        console.error("Erro ao deletar cliente", error)
        }
    }   

    if(loading) {
        return <p>Loading...</p>
    }

    return(
        <div className="bg-slate-800 min-h-screen p-10">
            <form onSubmit={handleSubmit} className="flex justify-center gap-10">
                <input type="text" value={clientForm.name} placeholder="Digite o nome"
                className="bg-white text-2xl rounded-lg text-center border-2"
                onChange={(e) => setClientForm({
                    ...clientForm,
                    name: e.target.value,
                })}></input>

                <input type="text" value={clientForm.phone} placeholder="Digite o numero"
                className="bg-white text-2xl rounded-lg text-center border-2"
                onChange={(e) => setClientForm({
                    ...clientForm,
                    phone: e.target.value,
                })}></input>

                <input type="email" value={clientForm.email} placeholder="Digite o email"
                className="bg-white text-2xl rounded-lg text-center border-2"
                onChange={(e) => setClientForm({
                    ...clientForm,
                    email: e.target.value,
                })}></input>

                <button type="submit" className="bg-white text-gray-500 px-6 py-2 rounded-md hover:bg-emerald-400"
                >Enviar</button>

            </form>

            {client.map((cliente) => (
                <div
                    key={cliente.id}
                    className="mt-4 flex justify-between items-center bg-slate-200 p-4 rounded-md"
                >
                    <div>
                        <p>Name: {cliente.name}</p>
                        <p>Phone: {cliente.phone}</p>
                        <p>Email: {cliente.email}</p>
                    </div>

                    <button
                    onClick={() => handleDelete(cliente.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-700"
                    >
                    Delete
                    </button>
                </div>
                ))}
        </div>
    );
}