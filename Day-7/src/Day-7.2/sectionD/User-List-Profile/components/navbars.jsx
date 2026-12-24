import { NavLink } from "react-router-dom"


function Navbars() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/userpage">Users</NavLink>
      </nav>
    </>
  )
}

export default Navbars