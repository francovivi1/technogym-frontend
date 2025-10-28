import React from "react";
import customCss from "./Programa.module.css";
import { useNavigate } from "react-router-dom";

const Programa = () => {
    const navigate = useNavigate();

   const handleClick = () => {
    navigate("/planes"); 
    window.scrollTo({
     top: 0,           // arriba de todo
  });
};

  return (
    <section className={customCss.section}>
      <div className={customCss.card}>
        <h2>
          El problema es porque no estas implementando
          <br />
          <span className={customCss.programa}>Nuestro programa</span>
        </h2>
        <p>
          No hace falta que hagas dietas estrictas donde pases hambre,
          interminables horas sufridas de ejercicio o usar productos y
          suplementos que no sirven para nada.
        </p>
        <p>
          Lo que debes hacer es aplicar el conocimiento correcto para que tu
          cuerpo avance hacia donde vos quieras.
        </p>
        <button className={customCss.button} onClick={handleClick}>Quiero unirme al programa</button>
      </div>
    </section>
  );
};

export default Programa;
