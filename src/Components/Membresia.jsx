import React, { useState } from 'react';
import customCss from './Membresia.module.css';
import { useNavigate } from 'react-router-dom';

const Membresia = () => {
  const [tipoPlan, setTipoPlan] = useState("mensual");
  const navigate = useNavigate();

  const handleChangue = () => {
    navigate("/checkout-pago"); // redirige al home después de cerrar sesión
  };

  const planes = [
    {
      nombre: "Básico",
      descripcion: "Guía efectiva y sin complicaciones",
      precioMensual: 20000,
      precioAnual: 200000,
      beneficios: [
        "Acceso a rutinas base de entrenamiento",
        "Seguimiento mensual por mensaje",
        "Videos explicativos de ejercicios",
        "Soporte por correo electrónico"
      ]
    },
    {
      nombre: "Pro",
      descripcion: "Mejorá tu vida con guía + nutrición personalizada",
      precioMensual: 35000,
      precioAnual: 350000,
      beneficios: [
        "Acceso completo a rutinas personalizadas",
        "Plan nutricional adaptado a tus objetivos",
        "Consultas semanales con tu entrenador",
        "Acceso a comunidad privada y desafíos mensuales"
      ]
    },
    {
      nombre: "Acceso Total",
      descripcion: "Todos los servicios y herramientas en un solo plan",
      precioMensual: 50000,
      precioAnual: 500000,
      beneficios: [
        "Entrenamiento 100% personalizado y actualizado",
        "Plan nutricional avanzado con seguimiento diario",
        "Consultas ilimitadas con entrenador y nutricionista",
        "Acceso anticipado a eventos, workshops y contenido premium"
      ]
    },
  ];

  return (
    <section className={customCss.contenedor}>
      <h2 className={customCss.planes}>Planes de membresía</h2>
      <p className={customCss.subtitulo}>
        Elegí el plan que mejor se adapte a tus necesidades. Pagos simples y seguros — elegí tu plan y comenzá a disfrutar.
      </p>

      <div className={customCss.boton}>
        <button
          onClick={() => setTipoPlan("mensual")}
          className={tipoPlan === "mensual" ? customCss.activo : ""}
        >
          Mensual
        </button>
        <button
          onClick={() => setTipoPlan("anual")}
          className={tipoPlan === "anual" ? customCss.activo : ""}
        >
          Anual
        </button>
      </div>

      <div className={customCss.cards}>
        {planes.map((plan, index) => (
          <div key={index} className={customCss.card}>
            <div className={customCss.header}>
              <h3>{plan.nombre}</h3>
              <span className={customCss.bestValue}>Best value</span>
            </div>
            <p>{plan.descripcion}</p>
            <h4 className={customCss.precio}>
              ${tipoPlan === "mensual" ? plan.precioMensual : plan.precioAnual}{" "}
              <span>/ {tipoPlan === "mensual" ? "Mes" : "Año"}</span>
            </h4>

            <ul className={customCss.lista}>
              {plan.beneficios.map((beneficio, i) => (
                <li key={i}>{beneficio}</li>
              ))}
            </ul>

            <button className={customCss.botonEmpezar} onClick={handleChangue}>Empezar</button>
            <p className={customCss.cancelar}>Cancelar ahora</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Membresia;