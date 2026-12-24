
import { useEffect, useState } from "react";
import AddToCartButton from "../Component/AddToCartButton";
import { useTheme } from "../hooks/useTheme";

function HomePage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { theme } = useTheme();
    const isDark = theme === "dark";

    useEffect(() => {
        const controller = new AbortController();

        async function loadProducts() {
            try {
                const response = await fetch("https://dummyjson.com/products?limit=3", {
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`Product API request failed (${response.status})`);
                }

                const data = await response.json();
                if (!Array.isArray(data.products)) {
                    throw new Error("Product API returned an unexpected response");
                }
                setProducts(data.products);
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    setError(requestError.message || "Could not load products");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProducts();
        return () => controller.abort();
    }, []);

    if (loading) return <p>Loading products...</p>;
    if (error) return <p role="alert">Error loading products: {error}</p>;

    return (
        <main
            className={`min-h-screen px-6 py-10 ${
                isDark ? "bg-black text-white" : "bg-white text-black"
            }`}
        >
            <h1 className="mb-8 text-center text-3xl font-bold">Products</h1>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
                {products.map((product) => (
                    <article
                        className={`flex flex-col overflow-hidden rounded-xl border shadow-lg ${
                            isDark
                                ? "border-neutral-700 bg-black"
                                : "border-neutral-300 bg-white"
                        }`}
                        key={product.id}
                    >
                        <img
                            className="h-56 w-full bg-white object-contain p-4"
                            src={product.thumbnail}
                            alt={product.title}
                        />
                        <div className="flex flex-1 flex-col p-5">
                            <h2 className="mb-2 text-xl font-semibold">{product.title}</h2>
                            <p
                                className={`mb-5 text-lg font-medium ${
                                    isDark ? "text-neutral-300" : "text-neutral-700"
                                }`}
                            >
                                ${product.price.toFixed(2)}
                            </p>
                            <div className="mt-auto">
                                <AddToCartButton product={product} />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default HomePage;