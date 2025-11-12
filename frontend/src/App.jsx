import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Clients from "./pages/Clients";

export default function App() {
    const token = localStorage.getItem("token");

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/auth" />} />
                <Route path="/auth" element={token ? <Navigate to="/clients" /> : <Auth />} />
                <Route path="/clients" element={token ? <Clients /> : <Navigate to="/auth" />} />
            </Routes>
        </Router>
    );
}
