import React, { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Header from "../Components/Header"; // o el nav que uses
import Footer from "../Components/Footer";  // opcional

const PublicLayout = () => {
  const { token } = useContext(AuthContext);
  const location = useLocation();

  // Si el usuario ya está logueado, bloqueamos /login y /register
  if (token && (location.pathname === "/login" || location.pathname === "/register")) {
    return <Navigate to="/dashboard" replace />;
  }

  const hideLayout = location.pathname === "/checkout-pago";

  return (
    <div>
      {!hideLayout && <Header />}
      <Outlet />
      {!hideLayout && <Footer />}
    </div>
  );
};

export default PublicLayout;