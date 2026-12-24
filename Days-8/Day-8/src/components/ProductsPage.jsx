// import { request } from "../Service/apiClient"
// console.log(request(await response.json()));

import { useEffect, useState } from "react"
import { getAllProducts, getCateories } from "../Service/productService";
import UseListParams from "../Hook/useListParams";
import SearchBox from "./SearchBox";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";
import ProductFilters from "./ProductFilters";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";


function ProductsPage() {
    const [{ search, category, sort, page }, updateParams] = UseListParams();
    
    const [products, setProducts] = useState([]);
    const [cateories, setCatories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setloadKey] = useState(0);

    
    useEffect(() => {
        const controllar = new AbortController;

        async function load() {
            try {
                setLoading(true);
                setError("");

                const [productsData, cateoryData] = await Promise.all([
                    getAllProducts({ signal: controllar.signal }),
                    getCateories({ signal: controllar.signal }),
                    // console.log(getAllProducts),
                    // console.log(getCateories)
                ]);

                // console.log(productsData.products);
                // console.log(cateoryData);

                setProducts(productsData.products);
                setCatories(cateoryData);

            } catch (err) {
                if (err.name !== "AbortError") setError(err.message);
            } finally {
                if (!controllar.signal.aborted) setLoading(false);
            }
        }

        load();
        return () => controllar.abort();
        
    }, [reloadKey]);

    
    //==============derived data (the pipeline)===========//

    // const search = "iPhone"
    const normalized = search.trim().toLowerCase();
    const searched = normalized
        ? products.filter((p) => p.title.toLowerCase().includes(normalized))
        : products;

    // console.log(normalized);
    // console.log(searched);

    // const category = 'smartphones';
    const filtered = category
    ? searched.filter((p) => p.category === category)
    : searched;

    // console.log(filtered);

    // const sort = "price-dec";
    function sortProducts(list, sort) {
        const copy = [...list];
        
        switch (sort) {
            case "price-asc":
                return copy.sort((a, b) => a.price - b.price);
            case "price-dec":
                return copy.sort((a, b) => b.price - a.price);
            case "rating-desc":
                return copy.sort((a, b) => a.price - b.price);
                case "title-asc":
                return copy.sort((a, b) => a.title.localeCompare(b.title));
                default:
                return copy;
            }
        }
        const sorted = sortProducts(filtered, sort);
        // console.log(sorted);
        

//============== Pagination ==============//

    const PAGE_SIZE = 12;
    const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
    const CurrentPage = Math.min(Math.max(page, 1), totalPages);
    const Start = (CurrentPage - 1) * PAGE_SIZE;
    const visible = sorted.slice(Start, Start + PAGE_SIZE);

    // ---------- rendering ---------- //
    if(loading) return <Loader text="Loading products..."/>
    if(error) {
        return <ErrorMessage message={error} onRetry={() => setloadKey((k) => k + 1)}/>;
    }


    return (
        <section>

            <h1>Products</h1>

            <SearchBox value={search} onSearch={(value) => updateParams({ search: value })} />

            <ProductFilters
                category={category}
                sort={sort}
                categories={cateories}
                onCategoryChange={(value) => updateParams({category: value})}
                onSortChange={(value) => updateParams({sort:value})}
            />

            <p className="results-count">
                {/* Showing {visible.length} of {sorted.length} Products */}
                Showing <strong className="results-count-number">{visible.length}</strong> of{" "}
                <strong className="results-count-number">{sorted.length}</strong> Products
            </p>

            {visible.length === 0 ? (
               <EmptyState message="No products match your filters."/> 
            ) : (
                <div className="grid">
                    {visible.map((product) => (
                       <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
            )}

            

            <Pagination
                page={CurrentPage}
                totalPages={totalPages}
                onPageChange={(next) => updateParams({ page: next }, { resetPage: false })}
            />

        </section>
    )
}

export default ProductsPage