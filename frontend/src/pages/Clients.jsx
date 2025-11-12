import { useState, useEffect } from "react";
import api from "../api/axios";
import ClientForm from "../components/ClientForm";
import ClientTable from "../components/ClientTable";
import ClientModal from "../components/ClientModal";

export default function Clients() {
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState(null);

    const fetchClients = async () => {
        try {
            const res = await api.get("/clients/");
            setClients(res.data);
        } catch {
            alert("Ошибка загрузки клиентов");
        }
    };

    const addClient = async (data) => {
        try {
            await api.post("/clients", data);
            fetchClients();
        } catch {
            alert("Ошибка добавления клиента");
        }
    };

    const updateClient = async (client) => {
        try {
            await api.patch(`/clients/${client.id}`, client);
            setSelectedClient(null);
            fetchClients();
        } catch {
            alert("Ошибка обновления");
        }
    };

    const deleteClient = async (id) => {
        const confirmDelete = window.confirm("Вы уверены, что хотите удалить этого клиента?");
        if (!confirmDelete) return;

        try {
            await api.delete(`/clients/${id}`);
            fetchClients();
        } catch {
            alert("Ошибка удаления");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/auth";
    };

    useEffect(() => {
        fetchClients();
    }, []);

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Список клиентов</h2>
                <button className="btn btn-secondary" onClick={logout}>Выйти</button>
            </div>

            <ClientForm onAdd={addClient} />
            <ClientTable clients={clients} onSelect={setSelectedClient} onDelete={deleteClient} />
            <ClientModal client={selectedClient} onClose={() => setSelectedClient(null)} onSave={updateClient} />
        </div>
    );
}
