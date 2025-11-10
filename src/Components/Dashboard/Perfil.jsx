import React, { useState } from "react";
import customCss from "./Perfil.module.css";
import EditarPerfil from "./Perfil/EditarPerfil";
import AdministrarPlan from "./Perfil/AdministrarPlan";
import Cuenta from "./Perfil/Cuenta";

const Perfil = ({ user, setUser }) => {
  const [seccion, setSeccion] = useState("cuenta");

  const renderSeccion = () => {
    switch (seccion) {
      case "cuenta":
        return <Cuenta usuario={user} onEditar={() => setSeccion("editar")} />;
      case "editar":
        return (
          <EditarPerfil
            usuario={user}
            onVolver={() => setSeccion("cuenta")}
            onUsuarioActualizado={(nuevoUsuario) => {
              setUser(nuevoUsuario); 
              setSeccion("cuenta"); 
            }}
          />
        );
      case "plan":
        return <AdministrarPlan usuario={user} />;
      default:
        return null;
    }
  };

  if (!user) return <p>Cargando...</p>;

  return (
    <div className={customCss.container}>
      <div className={customCss.tabs}>
        <button
          className={`${customCss.tab} ${seccion === "cuenta" ? customCss.active : ""}`}
          onClick={() => setSeccion("cuenta")}
        >
          Cuenta
        </button>
        <button
          className={`${customCss.tab} ${seccion === "editar" ? customCss.active : ""}`}
          onClick={() => setSeccion("editar")}
        >
          Editar Perfil
        </button>
        <button
          className={`${customCss.tab} ${seccion === "plan" ? customCss.active : ""}`}
          onClick={() => setSeccion("plan")}
        >
          Administrar Plan
        </button>
      </div>

      <div className={customCss.content}>{renderSeccion()}</div>
    </div>
  );
};

export default Perfil;