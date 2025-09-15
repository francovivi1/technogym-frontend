import React from 'react'
import customCss from './Caminos.module.css';

const Caminos = () => {
  return (
    <div className={customCss.padre}>

      <div className={customCss.tituloWrapper}>
        <h2 className={customCss.tituloPrincipal}>¿Qué camino vas a tomar?</h2>
        <span className={customCss.tituloFondo}>Last Chance</span>
      </div>

      <div className={customCss.containerPadre}>
      <div className={customCss.container}>
        <div className={customCss.card}>
          <div className={customCss.front}>
            <p className={customCss.frontHeading}>Front card</p>
            <p>Follow Me For More</p>
          </div>
          <div className={customCss.back}>
            <p className={customCss.backHeading}>Back card</p>
            <p>Follow Me For More</p>
          </div>
        </div>
      </div>

      <div className={customCss.container}>
        <div className={customCss.card}>
          <div className={customCss.front}>
            <p className={customCss.frontHeading}>Front card</p>
            <p>Follow Me For More</p>
          </div>
          <div className={customCss.back}>
            <p className={customCss.backHeading}>Back card</p>
            <p>Follow Me For More</p>
          </div>
        </div>
      </div>
      </div>
    
    <button><a href="../Routes/Planes.jsx">¡Empieza Ahora!</a></button>
    </div>
  )
}

export default Caminos
