import { Outlet } from "react-router-dom"
import Navbars from "../components/navbar"
import Footers from "../components/footer"


function Mainlayout() {
  return (
    <>
      <Navbars/>
      <main className="containers">
        <Outlet />
      </main>
      <Footers />
    </>
  )
}

export default Mainlayout