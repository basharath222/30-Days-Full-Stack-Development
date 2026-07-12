import React from 'react'
import { Link } from 'react-router-dom'
import '../css/NavBar.css'
export default function NavBar() {
  return (
    <nav className='navbar'>
        <div >
            <Link to="/" className="navbar-Logo">Drama App</Link>
        </div>
        <div className='nav-link' >
            <Link to="/" className="navbar-links">Home</Link>
            <Link to="/favourite" className="navbar-links">Favourites</Link>
        </div>
    </nav>
  )
}
