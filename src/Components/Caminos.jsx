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
              <p className={customCss.frontHeading}>Unete al <br />Programa</p>
            </div>
            <div className={customCss.back}>
              <p>
                Decidi unirte y disfruta de todas las herramientas que ofrecemos
                para ayudarte a crecer dia a dia, no te lo pierdas!.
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
                Cada día que postergás tu cambio, es un día más lejos de tu meta.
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
