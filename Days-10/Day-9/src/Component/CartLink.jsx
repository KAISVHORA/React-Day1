import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"
import { useTheme } from "../hooks/useTheme"


function CartLink() {
    const { totalItems } = useCart();
    const { theme } = useTheme();
    return (
        <Link
            className={`inline-flex max-w-[80%] items-center rounded-[10px] border border-solid px-[15px] py-[8px] text-center shadow-[0_0_10px_black] ${
                theme === "dark" ? "border-white" : "border-black"
            }`}
            to="/cart"
            aria-label={`Cart with ${totalItems} Items`}
        >
            🛒 <span className="badge">{totalItems}</span>
        </Link>
    )
}

export default CartLink