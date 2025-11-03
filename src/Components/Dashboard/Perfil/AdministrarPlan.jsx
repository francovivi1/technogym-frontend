import React from "react";
import customCss from "./AdministrarPlan.module.css";

const AdministrarPlan = ({ usuario }) => {
  // Simulamos si el usuario tiene plan activo o no
  const esMiembro = usuario?.planActivo; // true o false

  return (
    <div className={customCss.container}>
      {!esMiembro ? (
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
              <strong>No eres miembro de TcnGym</strong>
            </p>
            <p className={customCss.texto}>
              Únete a TcnGym y ten acceso a todas nuestras <br /> increíbles
              funciones y Rutinas/Recetas creadas <br /> por nuestro br equipo.
              ¡Te esperamos!
            </p>
          </div>

          <button className={customCss.btnAzul}>Únete a TcnGym</button>
        </div>
      ) : (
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
              Suscripción: <strong>Acceso Total</strong> <br />
              Vence el: <strong>xx/xx</strong>
            </p>
          </div>

          <div className={customCss.botones}>
            <button className={customCss.btnRojo}>Cancelar Plan</button>
            <button className={customCss.btnAzul}>Cambiar Plan</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdministrarPlan;
