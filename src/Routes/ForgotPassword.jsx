import React, { useState } from "react";
import Swal from "sweetalert2";
import customCss from "./ForgotPassword.module.css"
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleVolver = () => {
    navigate("/login")
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Error al enviar correo");
      Swal.fire({
        title: "Correo enviado",
        text: "Revisa tu bandeja de entrada para restablecer la contraseña.",
        icon: "success",
      });
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: "No se pudo enviar el correo. Intenta nuevamente.",
        icon: "error",
      });
    }
  };

  return (
    <div className={customCss.formContainer}>
      <div className={customCss.container}>
      <h2>Recuperar contraseña</h2>
      <p>Ingresá tu email y te enviaremos un enlace para restablecerla. </p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Ingresa tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={customCss.inpPass}
        />
        <div className={customCss.btnsForm}>
          <button className={customCss.btnLog} onClick={handleVolver}>Volver al login</button>
          <button className={customCss.btnEnviar} type="submit">Enviar enlace</button>
        </div>
      </form>
        
      </div>
    </div>
  );
};

export default ForgotPassword;
