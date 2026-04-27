import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <header>
        <h1>Weather App</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/weather">Weather</Link>
            <Link to="/contact">Contac</Link>
        </nav>
    </header>
  )
}

export default NavBar