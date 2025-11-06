import React from 'react'
import customCss from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={customCss.footer}>
        <div className={customCss.footerContainer}>

        <div className={customCss.contenedor}>
            <p className={customCss.contactPhone}>(2284) 421632</p>
            <a href="mailto:hello@technoGym.com" className={customCss.contactEmail}>
            infofvymp@gmail.com
            </a>
            <p className={customCss.contactAddress}>
            Av. Urquiza 3344 <br /> Olavarria | Argentina
          </p>
        </div>


        <div className={customCss.contenedor}>
            <h3 className={customCss.titleh3}>Mantenete en contacto</h3>
            <p className={customCss.subtitle}>Unete a nuestro canal para recibir las ultimas noticias.</p>
            <input
                type="email"
                placeholder="Email Address* "
                className={customCss.footerInput}
            />
        </div>


        <div className={customCss.contenedor}>
            <div className={customCss.logoBrand}>
                <img src="./logo.png" alt="TechnoGym logo" className={customCss.footerLogo} />
                <span className={customCss.footerBrand}>TcnGym</span>
            </div>
            <p className={customCss.footerBottom}>©2025 All rights reserved. | Designed by MYF</p>
        </div>


        <div className={customCss.contenedor}>
          <nav className={customCss.footerNav}>
            <a href="/">HOME</a>
            <a href="/planes">PLANS</a>
            <a href="/login">LOGIN</a>
            <a href="/register">REGISTER</a>
            <a href="/contact">CONTACT US</a>
          </nav>
          <div className={customCss.footerSocial}>
            <p className={customCss.footerSocialTitle}>Social media</p>
            <div className={customCss.footerSocialLinks}>
              <a href="https://www.instagram.com/" target='__blank'>Instagram</a>
              <a href="https://www.facebook.com/" target='__blank'>Facebook</a>
              <a href="https://www.youtube.com/" target='__blank'>Youtube</a>
            </div>
          </div>
        </div>
        </div>
    </footer>
  )
}

export default Footer
