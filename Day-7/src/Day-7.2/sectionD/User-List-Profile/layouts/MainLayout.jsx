import { Outlet } from "react-router-dom"
import Navbars from "../components/navbars"
import Footers from "../components/footers"


function MainLayout() {
  return (
    <div className="containers">
      <Navbars/>
      <main className="containers">
        <Outlet/>
      </main>
      <Footers/>
    </div>
  )
}

export default MainLayout