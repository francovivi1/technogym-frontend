import React from 'react'
import customCss from './Contact.module.css'

const Contact = () => {
  return (
    <div className={customCss.padreForm}>
            <form className={customCss.formContact}>
                <h2>Contactanos</h2>
                <div className={customCss.nombre}>
                    <label>Nombre:</label>
                    <input 
                        type="text"
                        placeholder='Ingrese su nombre' 
                        className={customCss.inpForm}/>
                </div>
    
                <div className={customCss.apellido}>
                    <label>Apellido:</label>
                    <input 
                        type="text"
                        placeholder='Ingrese su apellido'
                        className={customCss.inpForm} />
                </div>
    
                <div className={customCss.correo}>
                    <label>Correo electronico:</label>
                    <input 
                        type="text"
                        placeholder='Ingrese su correo electronico'
                        className={customCss.inpForm} />
                </div>
    
                <div className={customCss.telefono}>
                    <label>Telefono:</label>
                    <input 
                        type="text"
                        placeholder='Ingrese su telefono'
                        className={customCss.inpForm} />
                </div>
    
                <div className={customCss.mensaje}>
                    <label>Mensaje:</label>
                    <textarea 
                        type="textarea"
                        placeholder='Mensaje'
                        className={customCss.inpForm} />
                </div>

                <button className={customCss.btnEnviar}>Enviar</button>
            </form>
          
        </div>
  )
}

export default Contact
