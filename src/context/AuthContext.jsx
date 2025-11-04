import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // ✅ Buscar en localStorage o sessionStorage al iniciar
  useEffect(() => {
    const savedUser =
      localStorage.getItem("user") || sessionStorage.getItem("user");
    const savedToken =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
  }, []);

  // ✅ login con control de persistencia
  const login = (userData, jwt, rememberSession = false) => {
  setUser(userData);
  setToken(jwt);

  if (rememberSession) {
    // Guarda en localStorage y limpia sessionStorage
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", jwt);
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
  } else {
    // Guarda en sessionStorage y limpia localStorage
    sessionStorage.setItem("user", JSON.stringify(userData));
    sessionStorage.setItem("token", jwt);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }
};

  // ✅ logout seguro: limpia ambos storages
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};