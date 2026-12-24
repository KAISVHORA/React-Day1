import { NavLink } from 'react-router-dom'

function Navbars() {
  return (
    <>
        <nav className='navbar'>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </nav>
    </>
  )
}

export default Navbars