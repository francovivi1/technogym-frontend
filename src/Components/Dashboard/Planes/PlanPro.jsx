import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import customCss from "./PlanPro.module.css";

export default function PlanPro() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/planes-pro/${id}`)
      .then((res) => setPlan(res.data))
      .catch(console.error);
  }, [id]);

  if (!plan) return <p>Cargando...</p>;

  return (
    <div className={customCss.container}>
      <h2>{plan.nombre}</h2>
      <p>{plan.descripcion}</p>
      <p>{plan.semanas} semanas • {plan.duracionMinutos} min</p>

      {plan.semanasPlan.map((semana) => (
        <div key={semana.id} className={customCss.semanaCard}>
          <h3>Semana {semana.numero} — {semana.titulo}</h3>
          <p>{semana.descripcion}</p>
          
          <ul className={customCss.listaDias}>
            {semana.dias.map((dia) => (
              <li key={dia.id} className={customCss.cardDia}>
                <strong>{dia.dia}</strong>
                <p>{dia.contenido}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}