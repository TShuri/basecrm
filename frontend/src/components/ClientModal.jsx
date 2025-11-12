import { useState, useEffect } from "react";

export default function ClientModal({ client, onClose, onSave }) {
    const [localClient, setLocalClient] = useState(null);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (client) {
            setLocalClient({ ...client });
            setErrors({});
        }
    }, [client]);

    if (!client || !localClient) return null;

    const validate = () => {
        const newErrors = {};
        if (!localClient.name.trim()) newErrors.name = "Имя не может быть пустым";
        if (!localClient.email.trim()) newErrors.email = "Email не может быть пустым";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(localClient.email))
            newErrors.email = "Некорректный email";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validate()) return; // не сохраняем, если есть ошибки
        onSave(localClient);
    };

    return (
        <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Клиент {localClient.name}</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <input
                            className={`form-control mb-2 ${errors.name ? "is-invalid" : ""}`}
                            value={localClient.name}
                            onChange={(e) => setLocalClient({ ...localClient, name: e.target.value })}
                            placeholder="Имя"
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}

                        <input
                            className={`form-control mb-2 ${errors.email ? "is-invalid" : ""}`}
                            value={localClient.email}
                            onChange={(e) => setLocalClient({ ...localClient, email: e.target.value })}
                            placeholder="Email"
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}

                        <input
                            className="form-control mb-2"
                            value={localClient.phone}
                            onChange={(e) => setLocalClient({ ...localClient, phone: e.target.value })}
                            placeholder="Телефон"
                        />

                        <select
                            className="form-select"
                            value={localClient.status}
                            onChange={(e) => setLocalClient({ ...localClient, status: e.target.value })}
                        >
                            <option value="new">New</option>
                            <option value="in_work">In Work</option>
                            <option value="done">Done</option>
                        </select>

                        <div className="mb-2">
                            <label className="form-label">Дата создания:</label>
                            <input
                                type="text"
                                className="form-control"
                                value={new Date(localClient.created_at).toLocaleString()}
                                readOnly
                            />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={onClose}>Закрыть</button>
                        <button className="btn btn-primary" onClick={handleSave}>Сохранить</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
