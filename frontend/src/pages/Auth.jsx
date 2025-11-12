import { useState } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const toggleForm = () => setIsLogin(!isLogin);

    return (
        <div className="container mt-5" style={{ maxWidth: "400px" }}>
            <h2 className="mb-4 text-center">{isLogin ? "Вход" : "Регистрация"}</h2>
            {isLogin ? <LoginForm /> : <RegisterForm />}
            <div className="text-center mt-3">
                <button className="btn btn-link" onClick={toggleForm}>
                    {isLogin ? "Зарегистрироваться" : "Войти"}
                </button>
            </div>
        </div>
    );
}
