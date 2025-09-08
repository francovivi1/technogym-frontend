import React from 'react'
import customCss from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={customCss.footer}>
        <div>
            <p className={customCss.contactPhone}>(2284) 33333</p>
            <a href="mailto:hello@technoGym.com" className={customCss.contactEmail}>
            hello@technoGym.com
            </a>
            <p className={customCss.contactAddress}>
            Av. Urquiza 3344 <br /> Olavarria | Argentina
          </p>
        </div>


        <div>
            <h3>Mantenete en contacto</h3>
            <p>Unete a nuestro canal para recibir las ultimas noticias.</p>
            <input
                type="email"
                placeholder="Email Address*"
                className={customCss.footerInput}
            />
        </div>


        <div>
            <img src="./logo.png" alt="TechnoGym logo" className={customCss.footerLogo} />
            <span className={customCss.footerBrand}>TcnGym</span>
        </div>


        <div className={customCss.footerColumn}>
          <nav className={customCss.footerNav}>
            <a href="#">HOME</a>
            <a href="#">PLANS</a>
            <a href="#">ABOUT US</a>
            <a href="#">SERVICE</a>
            <a href="#">CONTACT US</a>
          </nav>
          <div className={customCss.footerSocial}>
            <p className={customCss.footerSocialTitle}>Social media</p>
            <div className={customCss.footerSocialLinks}>
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">Youtube</a>
            </div>
          </div>
        </div>

        <div className={customCss.footerBottom}>
        ©2025 All rights reserved. | Designed by MYF
        </div>
    </footer>
  )
}

export default Footer
