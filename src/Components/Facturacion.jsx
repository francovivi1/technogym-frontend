import React from 'react'
import customCss from './Facturacion.module.css'

const Facturacion = () => {
  return (
    <section className={customCss.section}>
      <h6 className={customCss.subtitulo}>Pagos</h6>
      <h3 className={customCss.titulo}>
        Todo lo que Necesitas Saber Sobre <br />
        nuestra Facturación
      </h3>

      {/* Bloque 1 */}
      <div className={customCss.row}>
        <div className={customCss.text}>
          <img src="./icon-carrito.png" alt="carrito" className={customCss.icon}/>
          <h4>Elegi tu plan</h4>
          <p>Elegís el plan que más se acomode a<br/>tus planes en la app</p>
        </div>
        <div className={customCss.image}>
          <img src="./phone.png" alt="celular" />
        </div>
      </div>

      {/* Bloque 2 - invertido */}
      <div className={`${customCss.row} ${customCss.reverse}`}>
        <div className={customCss.text}>
          <img src="./icon-tarjeta.png" alt="tarjeta" className={customCss.icon}/>
          <h4>Elegís la forma de pago</h4>
          <p>Pagás con la mejor opción que tengas<br/>a disposición</p>
        </div>
        <div className={customCss.image}>
          <img src="./medios-pago.png" alt="métodos de pago" />
        </div>
      </div>

      {/* Bloque 3 */}
      <div className={customCss.row}>
        <div className={customCss.text}>
          <img src="./tilde.png" alt="tilde" className={customCss.icon}/>
          <h4>¡Listo, ya sos parte!</h4>
          <p>Al finalizar podrás ver que todo<br/>salió bien y listo, sos parte de TCN</p>
        </div>
        <div className={customCss.image}>
          <img src="./pago-exitoso.png" alt="pago exitoso" />
        </div>
      </div>
    </section>
  )
}

export default Facturacion