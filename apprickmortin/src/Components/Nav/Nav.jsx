import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav>
        <ul>
            <Link to='/'><li>Home</li></Link>
            <Link to='/characters'><li>Characters</li></Link>
            <Link to='/about'><li>About</li></Link>            
            {/* <li><a href="/">Home</a></li>
            <li><a href="/characters">Characters</a></li>
            <li><a href="/about">About</a></li> */}
        </ul>
    </nav>
  )
}

export default Nav