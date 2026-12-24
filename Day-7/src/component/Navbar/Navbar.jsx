import { NavLink } from "react-router-dom"
import "./navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
        </nav>
    )
}

export default Navbar