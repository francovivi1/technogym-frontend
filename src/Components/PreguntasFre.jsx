import React, { useState } from "react";
import { pregs } from "../utils/pregs";
import customCss from "./PreguntasFre.module.css";

const PreguntasFre = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={customCss.padre}>
      <span className={customCss.tituloFondo}>
        TechnoGym TechnoGym TechnoGym TechnoGym
      </span>
      {/* Texto izq */}
      <div className={customCss.textoIzq}>
        <p>
          Programa exclusivo para gente que <br />
          verdaderamente
          <br />
          busque su cambio físico.
        </p>
      </div>

      {/* Lista preguntas */}
      <ul className={customCss.listaPregs}>
        {pregs.map((preg, index) => (
          <li key={index} className={customCss.itemPreg}>
            <button
              onClick={() => toggleFAQ(index)}
              className={customCss.btnPreg}
            >
              <span className={customCss.symbol}>
                {activeIndex === index ? "-" : "+"}
              </span>
              <span className={customCss.questionText}>{preg.question}</span>
            </button>
            {activeIndex === index && (
              <div className={customCss.respuesta}>
                <p>{preg.answer}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PreguntasFre;
