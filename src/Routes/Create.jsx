import React from 'react'
import customCss from './Create.module.css'

const Create = () => {
  return (
    <div className={customCss.padreForm}>
        <form className={customCss.formCreate}>
            <h2>Crear Cuenta</h2>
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

            <div className={customCss.direccion}>
                <label>Dirección:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su direccion'
                    className={customCss.inpForm} />
            </div>

            <div className={customCss.contraseña}>
                <label>Contraseña:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su contraseña'
                    className={customCss.inpForm} />
            </div>

            <div className={customCss.contraseña}>
                <label>Verificar Contraseña:</label>
                <input 
                    type="text"
                    placeholder='Verifique su contraseña' 
                    className={customCss.inpForm}/>
            </div>
            <button className={customCss.btnCrear}>Crear</button>
        </form>
      
    </div>
  )
}

export default Create
