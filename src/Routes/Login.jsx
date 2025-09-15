import React from 'react'
import customCss from './Login.module.css'


const Login = () => {
  return (
    <div className={customCss.loginContainer}>
      <form className={customCss.loginBox}>
        <h2 className={customCss.title}>Iniciar sesión</h2>

        <div className={customCss.email}>
            <label>Email:</label>
                <input 
                    type="email"
                    placeholder='Ingrese su email' 
                    className={customCss.inpForm}/>
        </div>

        <div className={customCss.Password}>
          <div className={customCss.olvPass}>
            <label>Contraseña:</label>
            <a href='#' className={customCss.contraseña}>¿Olvidaste tu contraseña?</a>
            </div>
            <input 
                type="password"
                placeholder='Ingrese su contraseña' 
                className={customCss.inpForm}/>
        </div>

        <div>
          <button type='submit' className={customCss.btnLogin}>
          ingresa
          </button>

          <p className={customCss.registerText}>
            ¿No tenes cuenta? <a href="#">Registrate</a>
          </p>

          <div className={customCss.separator}>
            <span></span> o continua con <span></span>
          </div>
          
          <button className={customCss.googleBtn}>
            <img src="./g-logo.png" alt="google"></img>
            with Google
          </button>
          </div>            
      </form>
    </div>
  )
}

export default Login
