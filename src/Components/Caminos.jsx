import React from "react";
import customCss from "./Caminos.module.css";
import { useNavigate } from "react-router-dom";

const Caminos = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/planes"); 
    window.scrollTo({
     top: 0,           // arriba de todo
  });
};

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
              <p className={customCss.frontHeading}>Subí de nivel</p>
            </div>
            <div className={customCss.back}>
              <p>
                Elige el camino del compromiso: cada entrenamiento te acerca a
                tu mejor versión. Aquí comienzan los cambios reales: más fuerza,
                más energía, más confianza. El esfuerzo de hoy es el resultado
                que verás mañana.
              </p>
            </div>
          </div>
        </div>

        <div className={customCss.container}>
          <div className={customCss.card}>
            <div className={customCss.front}>
              <p className={customCss.frontHeading}>Seguí igual..</p>
            </div>
            <div className={customCss.back}>
              <p>
                El otro camino es fácil… pero mantiene las mismas excusas, el
                cansancio constante y la falta de resultados. Cada día que
                postergás tu decisión, es un día más lejos de tu meta.
              </p>
            </div>
          </div>
        </div>
      </div>
        <button className={customCss.btnPlan} onClick={handleClick}>¡Empieza Ahora!</button>
    </div>
  );
};

export default Caminos;
