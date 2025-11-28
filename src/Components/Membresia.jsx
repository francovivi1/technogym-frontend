import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import customCss from "./Membresia.module.css";

const Membresia = () => {
  const [planes, setPlanes] = useState([]);
  const [tipoPlan, setTipoPlan] = useState("mensual");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios
      .get("http://localhost:3000/planes/todos")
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
      <div className={customCss.cards}>
        {planes.map((plan) => (
          <div key={plan.id} className={customCss.card}>
            <div className={customCss.header}>
              <span className={customCss.bestValue}>Best value</span>
            </div>
            <h3>{plan.nombre}</h3>
            <p>{plan.descripcion}</p>
            <h4 className={customCss.precio}>
              ${plan.precio} <span>/ Mes</span>
            </h4>
            <ul className={customCss.lista}>
              <li>Lorem</li>
              <li>Lorem</li>
              <li>Lorem</li>
              <li>Lorem</li>
            </ul>
            <button
              className={customCss.botonEmpezar}
              onClick={() => handleEmpezar(plan)}
            >
              Empezar
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Membresia;
