
import '../compoonents/Product-grop.css'
function ProductCard({ name, price, onAddToCart }) {
  return (
    <div>
      <div className='cards'>
        <h1>ProductCard</h1>
        <h3>{name}</h3>
        <p>₹{price}</p>
        <button onClick={onAddToCart}>Add to cart</button>
      </div>
    </div>
  )
}

export default ProductCard