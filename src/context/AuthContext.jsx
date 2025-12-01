import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    const savedUser =
      localStorage.getItem("user") || sessionStorage.getItem("user");
    const savedToken =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);

      // 🔥 Consulta de plan Pro al iniciar
      checkPlan(JSON.parse(savedUser), savedToken);
    }
  }, []);

  const checkPlan = async (userData, jwt) => {
    try {
      const res = await axios.get(`${API_URL}/users/me/plan`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });

      setIsPro(res.data.miembro === true);
    } catch (e) {
      setIsPro(false);
    }
  };

  const login = (userData, jwt, rememberSession = false) => {
    setUser(userData);
    setToken(jwt);

    if (rememberSession) {
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", jwt);
      sessionStorage.removeItem("user");
      sessionStorage.removeItem("token");
    } else {
      sessionStorage.setItem("user", JSON.stringify(userData));
      sessionStorage.setItem("token", jwt);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }

    checkPlan(userData, jwt); // 🔥 Actualiza estado Pro al loguear
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsPro(false);
    localStorage.clear();
    sessionStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, token, isPro, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};