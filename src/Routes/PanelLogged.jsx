import React, { useState, useEffect } from "react";
import customCss from "./PanelLogged.module.css"
import Rutinas from "../Components/Dashboard/Rutinas"
import Nutricion from "../Components/Dashboard/Nutricion"
import CalculadoraAlimentos from "../Components/Dashboard/CalculadoraAlimentos"
import CalculadoraCorporal from "../Components/Dashboard/CalculadoraCorporal"
import Perfil from "../Components/Dashboard/Perfil"
import Social from "../Components/Dashboard/Social"
import { useLocation } from "react-router-dom";

const PanelLogged = () => {
  const [view, setView] = useState("rutinas");
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  // Recuperamos la última vista de localStorage
  useEffect(() => {
  const lastView = location.state?.activeView || localStorage.getItem("lastView");
  if (lastView) setView(lastView);
}, [location.state]);

  const handleViewChange = (newView) => {
    setView(newView);
    localStorage.setItem("lastView", newView); // guardamos la vista actual
  };

  const getIconSrc = (base, isActive) => {
    return `./icon-${base}-${isActive ? "white" : "black"}.png`;
  };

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
      <div className={customCss.sidebar}>
        <div className={customCss.topSidebar}>
          <h3>TcnGym</h3>
          <img src="./icon-salir.png" alt="icon-salir" />
        </div>

        {sideBarItems.map((item) => (
          <button
            key={item.id}
            className={`${customCss.sidebarBtn} ${view === item.id ? customCss.active : ""}`}
            onClick={() => handleViewChange(item.id)}
          >
            <img src={getIconSrc(item.icon, view === item.id)} alt={`icono-${item.label.toLowerCase()}`} />
            <p>{item.label}</p>
          </button>
        ))}

        <div className={customCss.userSection}>
          <img src="./mateo.jpg" alt="usuario" />
          <div className={customCss.userContainer}>
            <p className={customCss.userName}>Mateo Pane</p>
            <p className={customCss.userPlan}>Plan_Gratuito</p>
          </div>
          <button className={customCss.dotsBtn} onClick={() => setShowPopup(!showPopup)}>⋯</button>
          {showPopup && (
            <div className={customCss.popupMenu}>
              <p onClick={() => alert("Cerrar sesión")}>Cerrar sesión</p>
              <span className={customCss.popupArrow}></span>
            </div>
          )}
        </div>
      </div>

      <div className={customCss.mainContent}>
        {view === "rutinas" && <Rutinas />}
        {view === "nutricion" && <Nutricion />}
        {view === "calculadora" && <CalculadoraAlimentos />}
        {view === "calculadoraCorp" && <CalculadoraCorporal />}
        {view === "perfil" && <Perfil />}
        {view === "social" && <Social />}
      </div>
    </div>
  );
};

export default PanelLogged;