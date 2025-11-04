import React, { useContext, useState, useEffect } from "react";
import customCss from "./Login.module.css";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../Components/ErrorMessage";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(false); // ✅ recordar sesión
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) =>
    password.length >= 5 && !/^[a-z]/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasErrors = false;
    if (!validateEmail(email)) {
      setEmailError("Correo inválido");
      hasErrors = true;
    } else setEmailError("");

    if (!validatePassword(password)) {
      setPasswordError("Contraseña inválida");
      hasErrors = true;
    } else setPasswordError("");

    if (hasErrors) return;

    try {
      console.log("📤 Enviando:", { email, password });
      const response = await fetch("http://localhost:3000/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});

const data = await response.json(); // 👈 primero parseás la respuesta

if (!response.ok) {
  console.log("❌ Error desde el backend:", data);
  throw new Error(data.message || "Error al iniciar sesión");
}

      // ✅ Guarda token según preferencia
      if (rememberSession) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }

      // ✅ Actualiza el contexto de auth
      login(data.user, data.token, rememberSession);

      Swal.fire({
        title: "Inicio de sesión exitoso",
        icon: "success",
        confirmButtonText: "Aceptar",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Error en la petición:", error);
      setServerError("Error al iniciar sesión. Por favor, revisa tus credenciales.");
    }
  };

  return (
    <div className={customCss.loginContainer}>
      <form className={customCss.loginBox} onSubmit={handleSubmit}>
        <h2 className={customCss.title}>Iniciar sesión</h2>

        {/* Email */}
        <div className={customCss.email}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            placeholder="Ingrese su email"
            onChange={(e) => setEmail(e.target.value)}
            className={`${customCss.inpForm} ${
              emailError ? customCss.errorInput : ""
            }`}
          />
          {emailError && <ErrorMessage message={emailError} />}
        </div>

        {/* Contraseña */}
        <div className={customCss.Password}>
          <div className={customCss.olvPass}>
            <label>Contraseña:</label>
            <Link to="/forgot-password" className={customCss.contraseña}>
  ¿Olvidaste tu contraseña?
</Link>
          </div>
          <div className={customCss.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${customCss.inpForm} ${
                passwordError ? customCss.errorInput : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={customCss.eyeButton}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {passwordError && <ErrorMessage message={passwordError} />}
        </div>

        {/* ✅ Recordar sesión */}
        <div className={customCss.rememberMe}>
          <input
            type="checkbox"
            id="rememberSession"
            checked={rememberSession}
            onChange={() => setRememberSession(!rememberSession)}
          />
          <label htmlFor="rememberSession" className={customCss.recordarLabel}>
            Recordar sesión
          </label>
        </div>

        {serverError && <ErrorMessage message={serverError} />}

        <button type="submit" className={customCss.btnLogin}>
          Ingresar
        </button>

        <p className={customCss.registerText}>
          ¿No tenés cuenta? <a href="/register">Registrate</a>
        </p>

        <div className={customCss.separator}> <span></span> o continua con <span></span>
         </div> <button className={customCss.googleBtn}> <img src="./g-logo.png" alt="google" /> with Google </button>
      </form>
    </div>
  );
};

export default Login;