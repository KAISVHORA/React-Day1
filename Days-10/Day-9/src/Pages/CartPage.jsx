import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"
import { useTheme } from "../hooks/useTheme"


function CartPage() {

    const { items, totalItems, totalPrice, increase, decrease, removeItem, clearCart } = useCart();
    const { theme } = useTheme();

    if (items.length === 0) {
        return (
            <section className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-center text-black">
                <h1 className="text-[30px] font-[700]">Your cart is empty</h1>
                <Link
                    className="mt-[30px] rounded-[10px] border-2 border-solid border-red-500 px-[12px] py-[6px] transition-colors hover:border-green-500"
                    to="/products"
                >
                    Browse products
                </Link>
            </section>
        )
    }
    return (
        <section className="min-h-screen bg-white p-6 text-black">
            <h1>Your cart ({totalItems} items)</h1>

            <ul className="cart-list space-y-4">
                {items.map((item) => (
                    <li
                        key={item.id}
                        className="cart-now flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-4 text-black shadow-sm"
                    >
                        <img className="h-16 w-16 object-contain" src={item.thumbnail} alt="" />
                        <div>
                            <h3 className="font-semibold text-black">{item.title}</h3>
                            <p className="text-green-600">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="qty">
                            <button
                                className="border-2 border-red-500 bg-white px-3 py-1 text-red-600"
                                onClick={() => decrease(item.id)}
                                aria-label={`Decrease ${item.title}`}
                            >
                                -
                            </button>
                            <span className="px-3 text-black">{item.quantity}</span>
                            <button
                                className="border-2 border-green-500 bg-white px-3 py-1 text-green-600"
                                onClick={() => increase(item.id)}
                                aria-label={`Increase ${item.title}`}
                            >
                                +
                            </button>
                        </div>
                        <strong className="text-green-600">
                            ${(item.price * item.quantity).toFixed(2)}
                        </strong>
                        <button
                            className="bg-white text-black"
                            onClick={() => removeItem(item.id)}
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>

            <p className="total mt-6 text-black">
                Total: <strong className="text-green-600">${totalPrice.toFixed(2)}</strong>
            </p>
            <button
                className={`m-[5px] border border-solid bg-black px-[15px] py-[8px] text-white ${theme === "dark" ? "border-white" : "border-black"
                    }`}
                onClick={clearCart}
            >
                Clear cart
            </button>
        </section>
    )
}

export default CartPage