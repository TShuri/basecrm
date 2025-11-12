import { useState } from "react";

export default function ClientForm({ onAdd }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", status: "new" });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(form);
        setForm({ name: "", email: "", phone: "", status: "new" });
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <div className="row g-2">
                <div className="col">
                    <input
                        className="form-control"
                        placeholder="Имя"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>
                <div className="col">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>
            </div>
            <div className="row g-2 mt-2">
                <div className="col">
                    <input
                        className="form-control"
                        placeholder="Телефон"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                </div>
                <div className="col">
                    <select
                        className="form-select"
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                    >
                        <option value="new">New</option>
                        <option value="in_work">In Work</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            </div>
            <button type="submit" className="btn btn-success w-100 mt-2">Добавить клиента</button>
        </form>
    );
}
