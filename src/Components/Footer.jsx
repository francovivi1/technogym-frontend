import React from 'react'
import customCss from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={customCss.footer}>
        <div>
            <p className="contact-phone">(2284) 33333</p>
            <a href="mailto:hello@technoGym.com" className="contact-email">
            hello@technoGym.com
            </a>
            <p className="contact-address">
            Av. Urquiza 3344 <br /> Olavarria | Argentina
          </p>
        </div>


        <div>
            <h3>Mantenete en contacto</h3>
            <p>Unete a nuestro canal para recibir las ultimas noticias.</p>
            <input
                type="email"
                placeholder="Email Address*"
                className="footer-input"
            />
        </div>


        <div>
            <img src="./logo.png" alt="TechnoGym logo" className='footer-logo' />
            <span className="footer-brand">TcnGym</span>
        </div>


        <div className="footer-column">
          <nav className="footer-nav">
            <a href="#">HOME</a>
            <a href="#">PLANS</a>
            <a href="#">ABOUT US</a>
            <a href="#">SERVICE</a>
            <a href="#">CONTACT US</a>
          </nav>
          <div className="footer-social">
            <p className="footer-social-title">Social media</p>
            <div className="footer-social-links">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">Youtube</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
        ©2025 All rights reserved. | Designed by MYF
        </div>
    </footer>
  )
}

export default Footer
