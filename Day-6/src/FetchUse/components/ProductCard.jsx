

function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>
      <p>⭐ {product.rating}</p>
    </article>
  );
}
export default ProductCard;