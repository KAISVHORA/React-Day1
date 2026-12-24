import { Link } from "react-router-dom"
import ProductCard from "../components/ProductCard"
import { useFavourites } from "../context/FavouritesContext"



function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div>
        <h1 className="font-semibold text-[red]">My Favourites ({favourites.length}) </h1>
        {favourites.length === 0 ? (
            <div>
                <h2>♡</h2>
                <p className="py-[20px] font-semibold">No favourite products yet.</p>
                <Link className="rounded-[10px] border border-black px-[10px] py-[5px]" to="/">Continue Shopping</Link>
            </div>
        ) : (
            <div className="flex flex-wrap gap-[12px]">
            {favourites.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
            </div>
        )}
    </div>
  )
}

export default Favourites