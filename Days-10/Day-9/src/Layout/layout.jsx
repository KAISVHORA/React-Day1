import { useTheme } from "../hooks/useTheme"
import Navbar from "../Component/navbar"
import { Navigate, Route, Routes } from "react-router-dom";
import CartPage from "../Pages/CartPage";
import HomePage from "../Pages/HomePage";

function Layout() {
    const { theme } = useTheme();
    return (
        <div className={theme}>
            <Navbar />
            <Routes>
                <Route path="/" element={<Navigate to="/products" replace />} />
                <Route path="/products" element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="*" element={<Navigate to="/products" replace />} />
            </Routes>
        </div>
    )
}

export default Layout
