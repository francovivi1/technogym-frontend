import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import customCss from "./PlanPro.module.css";
import axios from "axios";
import { useParams } from "react-router-dom";
import { API_URL } from "../../../api";

export default function PlanPro() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [plan, setPlan] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/planes-pro/${id}`)
      .then(res => setPlan(res.data))
      .catch(console.error);
  }, [id]);

  if (!plan) return <p>Cargando...</p>;

  // 🛑 Si el usuario NO es Pro → mostrar mensaje de bloqueo
  if (user?.plan !== "pro") {
    return (
      <div className={customCss.bloqueado}>
        <h2>Contenido exclusivo</h2>
        <p>Este plan forma parte del Plan Pro.</p>
        <a href="/planes" className={customCss.botonComprar}>Obtener Plan Pro</a>
      </div>
    );
  }

  // ✔ Si es Pro → mostrar el plan
  return (
    <div className={customCss.container}>
      <h2>{plan.nombre}</h2>
      <p>{plan.descripcion}</p>
      <p>{plan.semanas} semanas • {plan.duracionMinutos} min</p>

      {plan.semanasPlan.map(semana => (
        <div key={semana.id} className={customCss.semanaCard}>
          <h3>Semana {semana.numero} — {semana.titulo}</h3>
          <p>{semana.descripcion}</p>

          <ul className={customCss.listaDias}>
            {semana.dias.map(dia => (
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