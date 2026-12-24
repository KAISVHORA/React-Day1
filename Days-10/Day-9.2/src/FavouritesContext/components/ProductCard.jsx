import { useFavourites } from "../context/FavouritesContext"

function ProductCard({ product }) {
    const { toggleFavourite, isFavourite } = useFavourites();
    const liked = isFavourite(product.id);

    return (
        <div className="relative w-[32%] rounded-[10px] border-2 border-[red] shadow-lg shadow-red-500/50">
            <div>
                <div className="mx-auto text-center text-[85px]">
                    {product.image}
                </div>
                <button
                    className="absolute right-[20px] top-[5px] text-[25px]"
                    onClick={() => toggleFavourite(product)}
                >
                    <span className={liked ? "text-[red]" : ""}>
                        {liked ? "♥" : "♡"}
                    </span>
                </button>
            </div>
            <div className="bg-[#ff0000bb] p-[10px] font-semibold text-white">
                <h3 className="font-bold">{product.name}</h3>
                <p className="py-[10px]">₹{product.price.toLocaleString("en-IN")}</p>
                <button className="cursor-pointer rounded-[15px] border border-black bg-white px-[15px] py-[5px] text-black">add</button>
            </div>
        </div>
    )
}

export default ProductCard