import React from 'react'
import customCss from './Login.module.css'

const Login = () => {
  return (
    <div>
      <form>
        <h2>Iniciar sesión</h2>

        <div className={customCss.email}>
            <label>Email:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su email' 
                    className={customCss.inpForm}/>
        </div>

        <div className={customCss.email}>
            <label>Email:</label>
            <input 
                type="text"
                placeholder='Ingrese su email' 
                className={customCss.inpForm}/>
        </div>            
      </form>
    </div>
  )
}

export default Login
