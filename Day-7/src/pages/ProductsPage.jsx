
// import { request } from "../services/apiClient";
// console.log(await request('/product'));

// console.log(await request('/products'));

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, searchProducts } from "../services/productService";
import ProductCard from "../component/ProductCard";
import Loader from "../component/Loader";
import ErrorMessage from "../component/ErrorMessage";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  // const page = Number(searchParams.get("page") ?? 1);

  // function handleSearchSubmit(event) {
  //   // event.preventDefault();
  //   setSearchParams({ search: event.target.value, page: 1 });
  // }

  // function updateParam() {
  //   const next = new URLSearchParams(searchParams);
  //   if(value) next.set(key, value);
  //   else next.delete(key);
  //   setSearchParams(next);
  // }


  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");

        const data = search.trim()
          ? await searchProducts(search.trim(), { signal: controller.signal })
          : await getProducts({ limit: 20, signal: controller.signal });

        setProducts(data.products);

      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [search]);

  function handleChange(event) {
    const value = event.target.value;
    setSearchParams(value ? { search: value } : {});
  }

  return (
    <section>
      <h1>Products</h1>

      <input
        type="search"
        value={search}
        onChange={handleChange}
        placeholder="Search products..."
      />

      {loading && <Loader/>}
      {error && <ErrorMessage message={error}/>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}

      <div className="Group-grid">
        {products.map((product) => (
          <ProductCard key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  )
}

export default ProductsPage;