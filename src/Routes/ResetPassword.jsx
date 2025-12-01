import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import customCss from "./ResetPassword.module.css"
import { API_URL } from "../api";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      Swal.fire("Error", "Las contraseñas no coinciden", "error");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      if (!res.ok) throw new Error("Error al restablecer");
      Swal.fire("Listo", "Contraseña actualizada", "success");
      navigate("/login");
    } catch (err) {
      Swal.fire("Error", "No se pudo restablecer la contraseña", "error");
    }
  };

return (
    <div className={customCss.formContainer}>
      <div className={customCss.container}>
        <h2>Restablecer contraseña</h2>
        <p>Ingresá tu nueva contraseña.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Nueva contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={customCss.inpPass}
          />
          <input
            type="password"
            placeholder="Confirmar contraseña"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            className={customCss.inpPass}
          />
          <button type="submit" className={customCss.btnEnviar}>
            Guardar nueva contraseña
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;