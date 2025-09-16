import React from 'react'
import customCss from './Header.module.css'

const Header = () => {
  return (
    <header className={customCss.header}>
      <div className={customCss.logo}>
        <a href="/"><img src="/logo.png" alt="Logo" className={customCss.headerImg} /></a>
      </div>

      <nav className={customCss.nav}>
        <a href="/">Home</a>
        <a href="/planes">Planes</a>
        <a href="/contact">Contacto</a>
        <a href="/login" className={customCss.loginBtn}>Login</a>
        <a href="/register" className={customCss.registerBtn}>Register</a>
      </nav>
    </header>
  )
}

export default Header