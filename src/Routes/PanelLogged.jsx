import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import customCss from "./PanelLogged.module.css";
import Rutinas from "../Components/Dashboard/Rutinas";
import Nutricion from "../Components/Dashboard/Nutricion";
import CalculadoraAlimentos from "../Components/Dashboard/CalculadoraAlimentos";
import CalculadoraCorporal from "../Components/Dashboard/CalculadoraCorporal";
import Perfil from "../Components/Dashboard/Perfil";
import BtnTheme from "../Components/btnTheme";
import { API_URL } from "../api";

const PanelLogged = () => {
  const navigate = useNavigate();
  const { token, logout, isPro } = useContext(AuthContext);

  const [view, setView] = useState("rutinas");
  const [showPopup, setShowPopup] = useState(false);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  // 👉 Cargar última vista guardada al iniciar
  useEffect(() => {
    const saved = localStorage.getItem("lastView");
    if (saved) {
      setView(saved);
    } else {
      localStorage.setItem("lastView", "rutinas");
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("dashboardTheme") || "light";
    setTheme(saved);
    document.body.classList.toggle("dark", saved === "dark");
  }, []);

  // 👉 Cargar perfil del usuario
  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    axios
      .get(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error("Error al obtener perfil:", err);
        logout();
        navigate("/login", { replace: true });
      });
  }, [token]);

  // 👉 Cuando el usuario cambia de vista, guardarla
  const handleViewChange = (newView) => {
    setView(newView);
    localStorage.setItem("lastView", newView);
  };

  const sideBarItems = React.useMemo(() => {
    return isPro
      ? [
          { id: "rutinas", label: "Rutinas", icon: "rutinas" },
          { id: "nutricion", label: "Nutrición", icon: "nutricion" },
          { id: "calculadora", label: "Calc. Nutricional", icon: "calculadora" },
          { id: "calculadoraCorp", label: "Calc. Corporal", icon: "calculadora" },
          { id: "perfil", label: "Perfil", icon: "perfil" },
        ]
      : [
          { id: "rutinas", label: "Rutinas", icon: "rutinas" },
          { id: "nutricion", label: "Nutrición", icon: "nutricion" },
          { id: "perfil", label: "Perfil", icon: "perfil" },
        ];
  }, [isPro]);

 useEffect(() => {
  const allowedViews = sideBarItems.map(item => item.id);
  const saved = localStorage.getItem("lastView");

  if (saved && allowedViews.includes(saved)) {
    setView(saved);
  } else {
    setView(allowedViews[0]);
    localStorage.setItem("lastView", allowedViews[0]);
  }
}, [sideBarItems]);

  if (!user) return <p>Cargando perfil...</p>;

  const getIconSrc = (base, isActive) => {
    if (isActive) return `./icon-${base}-white.png`;

    return theme === "dark"
      ? `./icon-${base}-white.png`
      : `./icon-${base}-black.png`;
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("dashboardTheme", newTheme);
    document.body.classList.toggle("dark", newTheme === "dark");
  };

  const getSalirIcon = () => {
    return theme === "dark"
      ? "./icon-salir-white.png"
      : "./icon-salir-black.png";
  };

  return (
    <div className={customCss.containerPadre}>
      <div className={customCss.sidebar}>
        <div className={customCss.topSidebar}>
          <h3>TcnGym</h3>
          <BtnTheme theme={theme} onToggle={toggleTheme} />
          <img
            src={getSalirIcon()}
            alt="icon-salir"
            onClick={logout}
            style={{ cursor: "pointer" }}
          />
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
              alt={`icono-${item.label}`}
            />
            <p>{item.label}</p>
          </button>
        ))}

        <div className={customCss.userSection}>
          <img src={user.fotoPerfil} alt="usuario" />
          <div className={customCss.userContainer}>
            <p className={customCss.userName}>
              {user.nombre} {user.apellido}
            </p>
            <p className={customCss.userPlan}>
              {user.contrataciones?.[0]?.plan?.nombre || "Plan Gratuito"}
            </p>
          </div>
          <button
            className={customCss.dotsBtn}
            onClick={() => setShowPopup(!showPopup)}
          >
            ⋯
          </button>
          {showPopup && (
            <div className={customCss.popupMenu}>
              <p onClick={logout}>Cerrar sesión</p>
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
        {view === "perfil" && <Perfil user={user} setUser={setUser} />}
      </div>
    </div>
  );
};

export default PanelLogged;