import { useState } from "react";
import Navbar from "./Navbar"
import ProductCard from "./ProductCard";
import Num from "./Num";
import Persistent from "./Persistent";


function Apps() {
    const [Cart, setCart] = useState([]);

    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Keyboard", price: 1500 },
        { id: 3, name: "Mouse", price: 800 }
    ];

    function handleAddToCart(product) {
        setCart(prev => [...prev, product])
    }

    function handleClearCart() {
        setCart([]);
    }

    return (
        <>
            <div className="container">
                <div className="group-products">
                    <div className="product-flex">
                        <Navbar
                            Cart={Cart}
                            onClearCart={handleClearCart}
                        />
                    </div>

                    <h2 className="title-heading">-------Products-------</h2>

                    <div className="product-flex">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <Num/>
            <Persistent/>
        </>
    )
}

export default Apps