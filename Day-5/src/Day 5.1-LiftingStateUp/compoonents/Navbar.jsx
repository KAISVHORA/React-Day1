

function Navbar({ cartCount }) {
    return (
        <div>
        <h1 className="title-topic">4. Lifting State Up</h1>
            <div className="name-card">
                <h1>My Shop</h1>
                <span>Cart:- {cartCount} </span>
            </div>
        </div>
    )
}

export default Navbar