import React from 'react'
import customCss from './Header.module.css'

const Header = () => {
  return (
    <header className={customCss.header}>
      <div className={customCss.logo}>
        <img src="/logo.png" alt="Logo" className={customCss.headerImg} />
      </div>

      <nav className={customCss.nav}>
        <a href="#">Home</a>
        <a href="#">Planes</a>
        <a href="#">Contacto</a>
        <a href="#" className={customCss.loginBtn}>Login</a>
        <a href="#" className={customCss.registerBtn}>Register</a>
      </nav>
    </header>
  )
}

export default Header