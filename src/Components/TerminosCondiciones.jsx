import React from 'react'
import customCss from "./TerminosCondiciones.module.css"

const TerminosCondiciones = () => {
  return (
    <div className={customCss.pageWrapper}>
          <div className={customCss.pageContainer}>
            <h2>Términos y Condiciones</h2>
    
            <p>
              Estos Términos y Condiciones definen las condiciones y restricciones
              de utilización que usted acepta cuando descarga, acceda y utiliza la
              aplicación TechGym (en adelante “Aplicación TechGym”) y los servicios
              asociados, incluyendo las limitaciones de garantía y responsabilidad.
            </p>
    
            <p>
              Usted reconoce que estos Términos y Condiciones son efectivos del
              mismo modo que cualquier otro contrato escrito y que se compromete a
              respetarlos. En su defecto, no está autorizado a descargar o utilizar
              la Aplicación TechGym.
            </p>
    
            <p>
              La Aplicación TechGym y los servicios asociados con la misma son
              ofrecidos por la empresa TechGym Inc. (en adelante “TechGym” o
              “nosotros”). Para contactarse con nosotros, puede enviar un email a
              <strong> infofvymp@gmail.com</strong>.
            </p>
    
            <p>
              La Aplicación TechGym ofrece programas de entrenamiento, rutinas,
              planes personalizados y contenido deportivo para Usuarios gratuitos y
              Suscriptores, y no se considerarán en ningún caso un reemplazo de
              asesoramiento o diagnóstico médico.
            </p>
    
            <p>
              La práctica de actividad física sugerida por la aplicación puede no
              ser recomendable para ciertas personas en función de su estado de
              salud. Antes de utilizar los servicios, debe consultar a un médico o
              profesional de la salud.
            </p>
    
            <h4>El Usuario declara:</h4>
            <ul>
              <li>Haber alcanzado la mayoría de edad en su país o jurisdicción.</li>
              <li>
                En caso de tener al menos 15 años pero ser menor, utiliza la
                Aplicación TechGym solo con consentimiento y supervisión de un adulto
                responsable.
              </li>
              <li>
                Poseer plena capacidad para celebrar acuerdos y asumir obligaciones.
              </li>
              <li>
                Aceptar que el uso de las rutinas deportivas es bajo su exclusiva
                responsabilidad.
              </li>
            </ul>
    
            <p>
              TechGym no garantiza resultados específicos y no asume responsabilidad
              por lesiones o daños derivados del uso incorrecto del servicio.
            </p>
    
            <p>
              Todos los pagos son procesados por terceros autorizados. Las
              suscripciones pueden cancelarse en cualquier momento, pero no se
              realizarán reembolsos por períodos ya abonados.
            </p>
    
            <p>
              TechGym puede modificar estos Términos y Condiciones en cualquier
              momento. El uso continuo implicará la aceptación de las modificaciones
              realizadas.
            </p>
          </div>
        </div>
  )
}

export default TerminosCondiciones
