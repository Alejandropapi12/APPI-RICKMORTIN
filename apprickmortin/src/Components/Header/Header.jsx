import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="rick-header">
      <div className="header-content">
        <div className="logo-area">
          <span className="portal-ring"></span>
          <h1>RICK<span>AND</span>MORTY</h1>
        </div>
        <nav className="header-nav">
          <span className="dimension-tag">Dimensión C-137</span>
        </nav>
      </div>
    </header>
  )
}

export default Header