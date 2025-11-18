import React, { useEffect, useState } from "react";
import axios from "axios";
import customCss from "./AdministrarPlan.module.css";
import { useNavigate } from "react-router-dom";

const AdministrarPlan = () => {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/planes"); 
  }

  const cargarInfo = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const res = await axios.get("http://localhost:3000/users/me/plan", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setInfo(res.data);
      setLoading(false);
    } catch (err) {
      console.log("Error cargando plan", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarInfo();
  }, []);

  if (loading) return <p>Cargando...</p>;

  // Usuario sin plan
  if (!info || info.miembro === false) {
    return (
      <div className={customCss.container}>
        <div className={customCss.card}>
          <div className={customCss.info}>
            <div className={customCss.header}>
              <img src="/logo.png" alt="logo" className={customCss.logo} />
              <h4>TcnGym</h4>
            </div>

            <p className={customCss.noMiembro}>
              <img
                src="./cruzRoja.png"
                alt=""
                className={customCss.iconoError}
              />
              <strong>
                {info?.estado === "pendiente"
                  ? "Tu pago está pendiente"
                  : "No eres miembro de TcnGym"}
              </strong>
            </p>

            <p className={customCss.texto}>
              {info?.estado === "pendiente" ? (
                <>
                  Detectamos una contratación pendiente.
                  <br />
                  Cuando el pago se confirme podrás acceder a todas las
                  funciones.
                </>
              ) : (
                <>
                  Únete a TcnGym y ten acceso a todas nuestras <br /> increíbles
                  funciones y Rutinas/Recetas creadas <br /> por nuestro equipo.
                  ¡Te esperamos!
                </>
              )}
            </p>
          </div>

          <button className={customCss.btnAzul} onClick={handleClick}>Únete a TcnGym</button>
        </div>
      </div>
    );
  }

  // Usuario con plan activo
  const fecha = new Date(info.fecha).toLocaleDateString();

  return (
    <div className={customCss.container}>
      <div className={customCss.card}>
        <div className={customCss.info}>
          <div className={customCss.header}>
            <img src="/logo.png" alt="logo" className={customCss.logo} />
            <h4>TcnGym</h4>
          </div>

          <p className={customCss.activo}>
            <img
              src="./cruzVerde.png"
              alt="cruz-verde"
              className={customCss.iconoOk}
            />
            <strong>Tu plan está activo</strong>
          </p>

          <p className={customCss.texto}>
            Suscripción: <strong>{info.plan.nombre}</strong>
            <br />
            Contratado el: <strong>{fecha}</strong>
          </p>
        </div>

        <div className={customCss.botones}>
          <button className={customCss.btnRojo}>Cancelar Plan</button>
          <button className={customCss.btnAzul}>Cambiar Plan</button>
        </div>
      </div>
    </div>
  );
};

export default AdministrarPlan;