import { useEffect, useState } from "react";
import { searchProducts, getProducts } from "./Services/productService";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import EmptyState from "./components/EmptyState";
import ProductList from "./components/ProductList";

function Apps() {

        const [query, setQuery] = useState("");
        const [products, setProducts] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");
        const [reloadKey, setReloadKey] = useState(0);

        useEffect(() => {
            const controller = new AbortController();

            async function load() {
                try {
                    setLoading(true);
                    setError("");

                    const data = query.trim()
                        ? await searchProducts(query.trim(), { signal: controller.signal })
                        : await getProducts({ limit: 12, signal: controller.signal });

                    setProducts(data.products);
                } catch (err) {
                    if (err.name !== "AbortError") setError(err.message);
                } finally {
                    if (!controller.signal.aborted) setLoading(false);
                }
            }

            load();
            return () => controller.abort();
        }, [query, reloadKey]);


        return (
            <main className="container">
                <h1>Product Explorer</h1>

                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search products..."
                    aria-label="Search products"
                />

                {loading && <Loader />}
                {!loading && error && (
                    <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />
                )}
                {!loading && !error && products.length === 0 && (
                    <EmptyState message={`No products match "${query}".`} />
                )}
                {!loading && !error && products.length > 0 && (
                    <ProductList products={products} />
                )}
            </main>
        )
    }

export default Apps