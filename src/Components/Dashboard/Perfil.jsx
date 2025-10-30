import React, { useState } from "react";
import customCss from "./Perfil.module.css";
import EditarPerfil from "./Perfil/EditarPerfil";
import AdministrarPlan from "./Perfil/AdministrarPlan";
import Cuenta from "./Perfil/Cuenta";

const Perfil = () => {
  const [seccion, setSeccion] = useState("cuenta");

  const usuario = {
    nombre: "Mateo Pane",
    email: "mateopane04@gmail.com",
    genero: "Masculino",
    rol: "usuario",
  };

  const renderSeccion = () => {
    switch (seccion) {
      case "cuenta":
        return <Cuenta usuario={usuario} />;
      case "editar":
        return <EditarPerfil usuario={usuario} />;
      case "plan":
        return <AdministrarPlan usuario={usuario} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className={customCss.container}>
        <div className={customCss.tabs}>
          <button
            className={`${customCss.tab} ${
              seccion === "cuenta" ? customCss.active : ""
            }`}
            onClick={() => setSeccion("cuenta")}
          >
            Cuenta
          </button>
          <button
            className={`${customCss.tab} ${
              seccion === "editar" ? customCss.active : ""
            }`}
            onClick={() => setSeccion("editar")}
          >
            Editar Perfil
          </button>
          <button
            className={`${customCss.tab} ${
              seccion === "plan" ? customCss.active : ""
            }`}
            onClick={() => setSeccion("plan")}
          >
            Administrar Plan
          </button>
        </div>
        <div className={customCss.content}>{renderSeccion()}</div>
      </div>
    </div>
  );
};

export default Perfil;
