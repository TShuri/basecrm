import { useState } from "react";
import api from "../api/axios";

export default function RegisterForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            await api.post("/auth/register", { email, password });
            setMessage("Регистрация успешна! Теперь войдите.");
            setEmail("");
            setPassword("");
        } catch {
            setMessage("Пользователь с таким email уже существует.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {message && <div className="alert alert-info">{message}</div>}
            <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                className="form-control mb-3"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="btn btn-success w-100">Зарегистрироваться</button>
        </form>
    );
}
