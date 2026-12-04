
// import { useEffect, useState } from "react";
import { Request } from "../Services/apiClient";


export function getProducts({ limit = 12, signal } = {}) {
  return Request(`/products?limit=${limit}`, { signal });
}
export function getProductById(id, { signal } = {}) {
  return Request(`/products/${id}`, { signal });
}
export function searchProducts(query, { signal } = {}) {
  return Request(`/products/search?q=${encodeURIComponent(query)}`, { signal });
}



// Demo

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");


//   useEffect(() => {
//     const controller = new AbortController();

//     async function load() {
//       try {
//         setLoading(true);
//         setError("");
//         const data = await getProducts({ limit: 12, signal: controller.signal });
//         setProducts(data.products);
//       } catch (err) {
//         if (err.name !== "AbortError") setError(err.message);
//       } finally {
//         if (!controller.signal.aborted) setLoading(false);
//       }
//     }

//     load();
//     return () => controller.abort();
//   }, []);

// };

// // Sending Data: POST
// export function addProduct({ product }) {
//   return Request("/products/add", {
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(product)
//   })
// }

// async function handleSubmit(event) {
//   event.preventDefault();
//   try {
//     setSubmitting(true);
//     const created = await addProduct({ title, price: Number(price) });
//     setMessage(`Created product with id ${created.id}`);
//   } catch (err) {
//     setMessage(err.message);
//   } finally {
//     setSubmitting(false);
//   }
// }


// export default Products;