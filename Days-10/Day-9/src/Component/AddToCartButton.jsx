import { useCart } from "../context/CartContext"


function AddToCartButton({ product }) {
    const { items, addItem } = useCart();
    const inCart = items.find((item) => item.id === product.id);
    return (
        <>
            <button
                className="inline-block rounded-md border-2 border-red-500 bg-white [padding-inline:15px] py-[10px] font-semibold text-black transition-colors hover:border-green-500 focus:border-green-500 active:border-green-600"
                onClick={() => addItem(product)}
            >
                {inCart ? `In Cart (${inCart.quantity}) - add one more` : "Add to cart"}
            </button>
        </>
    )
}

export default AddToCartButton