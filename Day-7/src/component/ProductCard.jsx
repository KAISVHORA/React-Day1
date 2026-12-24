// import { request } from "../services/apiClient";
// console.log(await request('/product'));

import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <Link to={`/products/${product.id}`}>View details</Link>
    </article>
  )
}

export default ProductCard