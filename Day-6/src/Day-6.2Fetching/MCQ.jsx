//Day 6.2: Fetching Data from APIs — Exercises and Assessment//


// Section A — MCQs (10 Marks)

// 1-What does fetch() return?
// B. A Promise that resolves to a Response.

// 2- A server replies with status 404. What does fetch do?
// B. Resolves normally; response.ok is false.

// 3-Where should a data-fetching side effect be placed in a function component?
// B Inside useEffect (or an event handler). 

// 4-Why is useEffect(async () => {...}, []) incorrect?
// B. The effect callback must not return a Promise.

// 5-Which is the correct way to read the response body as JSON?
// response.json() wsiu A

// 6-What is the purpose of the dependency array [productId]?
// B. To re-run the effect when productId changes.

// 7-What does AbortController help with?
// A. Cancelling an outdated request.

// 8-Why do you see two network requests in development?
// B. React StrictMode mounts, unmounts and re-mounts components to reveal missing cleanup.

// 9-Which Vite variable name will be available in browser code?
// C. VITE_API_URL

// 10-Which of these should NOT be stored in a VITE_ variable?
// C. A private secret key.





// Section E — Debugging Challenge (10 Marks)

import { useEffect, useState } from "react";

function Products({ category }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                setLoading(true);
                setError("");

                const res = await fetch(
                    `https://dummyjson.com/products/category/${encodeURIComponent(category)}`,
                    { signal: controller.signal }
                );
                // const res = await fetch(`https://dummyjson.com/products/category/fragrances`);

                if (!res.ok) {
                    throw new Error(`Fail happen ${res.status}`)
                }

                const data = await res.json();

                setProducts(data.products);

            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        load();

        return () => controller.abort();
    }, [category]);


    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>

    return (
        <ul>
            {products.map((p) => (
                <li key={p.id}>{p.title}</li>
            ))}
        </ul>
    );
}


export default Products;