


function ProductCard({ product }) {
    return (
        <article className="card">
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
        </article>
    )
}

export default ProductCard