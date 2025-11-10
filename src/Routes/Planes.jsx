import React from 'react'
import Facturacion from '../Components/Facturacion'
import Testimonios from '../Components/Testimonios'
import WhatsAppBoton from '../Components/WhatsAppBoton'
import Membresia from '../Components/Membresia'
import customCss from "./Planes.module.css"

const Planes = () => {
  return (
    <div className={customCss.padrePlanes}>
     <Membresia/> 
     <Facturacion/> 
     <Testimonios/>
     <WhatsAppBoton/>
    </div>
  )
}

export default Planes

