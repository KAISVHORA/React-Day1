import { Outlet } from "react-router-dom"
import Footer from "../component/Footer/Footer"
import Navbar from "../component/Navbar/Navbar"
// import AddProductForm from "../AddProductForm"
import "./style.css"

function MainLayout() {
  return (
    <div className="container">
      <Navbar />
      <main className="Group-container">
        <Outlet />
        {/* <AddProductForm /> */}
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout