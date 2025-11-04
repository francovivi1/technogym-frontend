import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import customCss from "./Header.module.css";

const Header = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // redirige al home después de cerrar sesión
  };

  return (
    <header className={customCss.header}>
      {/* Logo */}
      <div className={customCss.logo}>
        <Link to="/">
          <img src="/logo.png" alt="Logo" className={customCss.headerImg} />
        </Link>
      </div>

      {/* Navegación */}
      <nav className={customCss.nav}>
        <Link to="/">Home</Link>
        <Link to="/planes">Planes</Link>
        <Link to="/contact">Contacto</Link>

        {!token ? (
          <>
            <Link to="/login" className={customCss.loginBtn}>Login</Link>
            <Link to="/register" className={customCss.registerBtn}>Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout} className={customCss.logoutBtn}>
              Cerrar sesión
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;