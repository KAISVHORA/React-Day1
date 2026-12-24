import { createContext, useContext, useEffect, useReducer } from "react";
import cartReducer, { initialState } from "./cartReducer";

const CartContext = createContext(null);
const STORAGE_KEY = "cart-v1";

function init() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialState
    } catch {
        return initialState;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState, init);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const totalItem = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const addItem = (product) => dispatch({ type: "ADD_ITEM", payload: product });
    const increase = (id) => dispatch({ type: "INCREASE", payload: id });
    const decrease = (id) => dispatch({ type: "DECREASE", payload: id });
    const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
    const clearCart = () => dispatch({ type: "CLEAR" });

    const value = {
        items: state.items,
        totalItems: totalItem,
        totalPrice,
        addItem,
        increase,
        decrease,
        removeItem,
        clearCart,
    };
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(){
    const context = useContext(CartContext);
    if(!context) throw new Error(`useCart must be used inside <CartProvider>`)
    return context;
}