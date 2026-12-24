

import { useState } from 'react';
import Navbar from './compoonents/Navbar'
import ProductCard from './compoonents/ProductCard'
import PropDrilling from './compoonents/PropDrilling'

function NavGroup() {
    const [cartCount, setCartCount] = useState(0);

    function handleAddToCart() {
        setCartCount((previousCount) => previousCount + 1);
    }
    return (
        <div className="container">
            <div className='Product-grop'>
                <Navbar cartCount={cartCount} />
                <div className='two-cards'>
                    <ProductCard name="Wireless Mouse" price={799} onAddToCart={handleAddToCart} />
                    <ProductCard name="Keyboard" price={1499} onAddToCart={handleAddToCart} />
                </div>
                <h1 className='title-topic'>5-Prop Drilling</h1>
                <PropDrilling/>
            </div>
        </div>
    )
}

export default NavGroup