import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import { getProductById } from "../services/productService";


// import { request } from "../services/apiClient";
// console.log(await request('/product'));


function ProductDetailsPage() {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                setLoading(true);
                setError("");

                const data = await getProductById({id: productId, signal: controller.signal});
                setProduct(data);
                // console.log(data);

            } catch (err) {
                if (err.name !== "AbortError") setError(err.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        load();
        return () => controller.abort();
    }, [productId]);

    if (loading) return <p>Loading product...</p>;
    if (error) return <p role="alert">{error}</p>;
    // if (!product) return <p>Product not found.</p>;

    return (
        <article className="details">
            <Link to="/products">← Back to products</Link>
            <h1>{product.title}</h1>
            <img src={product.thumbnail} alt={product.title} width="250px"/>
            <p>{product.description}</p>
            <p><strong>${product.price}</strong> • ⭐ {product.rating}</p>
        </article>
    )
}

export default ProductDetailsPage