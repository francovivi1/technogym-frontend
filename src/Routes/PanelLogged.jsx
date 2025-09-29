import React, { useState } from "react";
import customCss from "./PanelLogged.module.css"

const PanelLogged = () => {

    const [view, setView] = useState("rutinas")

    {/* SETEAMOS EL CAMBIO DE VISTA */}
    const handleViewChange = (newView) => {
    setView(newView);
  };

  {/* PARA CAMBIAR LOS ICONS DE ITEMS DE BLANCO A NEGRO Y VICEVERSA */}
  const getIconSrc = (base, isActive) => {
    return `./icon-${base}-${isActive ? "white" : "black"}.png`;
  };

  {/* DECLARAMOS LOS ITEMS */}
  const sideBarItems = [
    { id: "rutinas", label: "Rutinas", icon: "rutinas" },
    { id: "nutricion", label: "Nutrición", icon: "nutricion" },
    { id: "calculadora", label: "Calc. Nutricional", icon: "calculadora" },
    { id: "calculadoraCorp", label: "Calc. Corporal", icon: "calculadora" },
    { id: "perfil", label: "Perfil", icon: "perfil" },
    { id: "social", label: "Social", icon: "social" },
  ];

  return (
    <div className={customCss.containerPadre}>
      {/* SIDEBAR */}
      <div className={customCss.sidebar}>
        <div className={customCss.topSidebar}>
          <h3>TcnGym</h3>
          <img src="./icon-salir.png" alt="icon-salir" />
        </div>
        {sideBarItems.map((item) => (
          <button
            key={item.id}
            className={`${customCss.sidebarBtn} ${
              view === item.id ? customCss.active : ""
            }`}
            onClick={() => handleViewChange(item.id)}
          >
            <img
              src={getIconSrc(item.icon, view === item.id)}
              alt={`icono-${item.label.toLowerCase()}`}
            />
            <p>{item.label}</p>
          </button>
        ))}
        <div className={customCss.userSection}>
  <img src="./icon-user.png" alt="usuario" />
  <div>
    <p className={customCss.userName}>Mateo Pane</p>
    <p className={customCss.userPlan}>Plan_Gratuito</p>
  </div>
</div>
      </div>
      
    </div>
  );
};

export default PanelLogged;
