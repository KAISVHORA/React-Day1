
function Navbar({ Cart, onClearCart }) {
    const totalprice = Cart.reduce((total, item) => total + item.price, 0);
    return (
        <div>
            <h2 className="title-heading">---------My Shopping Store---------</h2>
            <div className="cards cards-items">
                <h1>Cart: {Cart.length}</h1>
                <h3>Total: ₹{totalprice}</h3>
                <button onClick={onClearCart}>
                    Clear Cart
                </button>
            </div>
        </div>
    )
}

export default Navbar