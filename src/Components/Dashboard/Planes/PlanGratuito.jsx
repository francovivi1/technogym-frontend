import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import customCss from "./PlanGratuito.module.css";
import { API_URL } from "../../../api";

export default function PlanGratuito() {
  const { id } = useParams();                // ← ID de la rutina
  const [ejercicios, setEjercicios] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API_URL}/detalle-rutina/rutina/${id}`)
      .then((res) => setEjercicios(res.data))   // ← guarda ejercicios reales
      .catch((err) => console.error(err));
  }, [id]);

  const volver = () => {
    navigate("/dashboard"); 
  };

  return (
    <div className={customCss.containerPlan}>
      <button className={customCss.volver} onClick={volver}>
              ← Volver
            </button>
      <div className={customCss.planContainerr}>
        <h2 className={customCss.tituloPlan}>Elige tu ejercicio</h2>

        <div className={customCss.cardPlanRut}>
          <h3 className={customCss.subtituloPlan}>Entrenamiento</h3>

          <div className={customCss.listaScroll}>
            {ejercicios.map((e) => (
              <div key={e.id} className={customCss.itemEjercicio}>
                <div className={customCss.numPlan}>{e.id}</div>

                <p className={customCss.nombrePlan}>{e.nombre}</p>

                <img
                  src={`${API_URL}${e.img}`}   // ← IMAGEN DEL BACKEND
                  alt={e.nombre}
                  className={customCss.imgEj}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}