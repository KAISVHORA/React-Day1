import ProductCard from "../components/ProductCard"
import products from "../data/products";

function Home() {
    return (
        <main>
            <h1 className="my-[10px] text-[20px] font-semibold text-[red]">All Products</h1>
            
            <div className="flex w-full flex-wrap gap-[10px]">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

        </main>
    )
}

export default Home