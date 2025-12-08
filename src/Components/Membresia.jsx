import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import customCss from "./Membresia.module.css";
import { API_URL } from "../api";

const Membresia = () => {
  const [planes, setPlanes] = useState([]);
  const [tipoPlan, setTipoPlan] = useState("mensual");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios
      .get(`${API_URL}/planes/todos`)
      .then((res) => setPlanes(res.data))
      .catch((err) => console.error("Error cargando planes", err));
  }, []);

  const handleEmpezar = (plan) => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/checkout-pago", { state: { plan } });
  };

  return (
    <section className={customCss.contenedor}>
      <h2 className={customCss.planes}>Planes de membresía</h2>
      <p className={customCss.subtitulo}>
        Elegí el plan que mejor se adapte a tus necesidades. <br /> Pagos
        simples y seguros — elegí tu plan y comenzá
        <br /> a disfrutar.
      </p>
      <div className={customCss.cards}>
        {planes.map((plan) => (
          <div key={plan.id} className={customCss.card}>
            <div className={customCss.header}>
              <span className={customCss.bestValue}>Best value</span>
            </div>
            <h3 className={customCss.nombrePlan}>{plan.nombre}</h3>
            <p className={customCss.descripcion}>{plan.descripcion}</p>
            <h4 className={customCss.precio}>
              ${plan.precio} <span>/ Mes</span>
            </h4>
            <ul className={customCss.lista}>
              {plan.caracteristicas?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            {plan.nombre !== "Plan Gratuito" && (
              <button
                className={customCss.botonEmpezar}
                onClick={() => handleEmpezar(plan)}
              >
                Empezar
              </button>
            )}
          </div>
        ))}
      </div>
      <div className={customCss.arrowDown}></div>
    </section>
  );
};

export default Membresia;
