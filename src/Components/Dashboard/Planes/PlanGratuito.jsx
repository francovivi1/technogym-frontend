import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import customCss from "./PlanGratuito.module.css";

export default function PlanGratuito() {
  const { id } = useParams();                // ← ID de la rutina
  const [ejercicios, setEjercicios] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/detalle-rutina/rutina/${id}`)
      .then((res) => setEjercicios(res.data))   // ← guarda ejercicios reales
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className={customCss.container}>
      <div className={customCss.planContainer}>
        <h2 className={customCss.titulo}>Elige tu ejercicio</h2>

        <div className={customCss.cardPlan}>
          <h3 className={customCss.subtitulo}>Entrenamiento</h3>

          <div className={customCss["lista-scroll"]}>
            {ejercicios.map((e) => (
              <div key={e.id} className={customCss.itemEjercicio}>
                <div className={customCss.num}>{e.id}</div>

                <p className="nombre">{e.nombre}</p>

                <img
                  src={`http://localhost:3000${e.img}`}   // ← IMAGEN DEL BACKEND
                  alt={e.nombre}
                  className={customCss["img-ej"]}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}