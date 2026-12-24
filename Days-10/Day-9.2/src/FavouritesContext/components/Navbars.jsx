import { NavLink } from "react-router-dom"
import { useFavourites } from "../context/FavouritesContext"


function Navbars() {

  const { favourites } = useFavourites();

  return (
    <div className="rounded-[10px] border border-[red] px-[15px] py-[10px] text-[20px]">
      {/* <h2>Favourites-Context</h2> */}
      <div className="flex justify-between" >
        <NavLink className="font-medium text-[red]" to="/">Home</NavLink>
        <NavLink className="font-medium text-[red]" to="/favourites">
          ♥ Favourites
          <span className="pl-[5px] text-[red]">
            {favourites.length}
          </span>
        </NavLink>
      </div>
    </div>
  )
}

export default Navbars