import React, { useEffect, useState } from "react";
import customCss from "./Create.module.css";
import { useNavigate } from "react-router-dom";
import ErrorMessageCreate from "../Components/ErrorMessageCreate";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";
import { API_URL } from "../api";

const Create = () => {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [direccion, setDireccion] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nombreError, setNombreError] = useState("");
  const [apellidoError, setApellidoError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [direccionError, setDireccionError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // const { setShowButtons } = useContext(BotonContext);

  // useEffect(() => {
  //     setShowButtons(false);

  //     return () => {
  //         setShowButtons(true);
  //     };
  // }, [setShowButtons]);

  const handleNombreChange = (e) => setNombre(e.target.value);
  const handleApellidoChange = (e) => setApellido(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handleDireccionChange = (e) => setDireccion(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);
  const handleConfirmPasswordChange = (e) => setConfirmPassword(e.target.value);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => {
    if (password.length < 5 || /^[a-z]/.test(password)) {
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasErrors = false;
    if (!nombre) {
      setNombreError("Nombre es obligatorio");
      hasErrors = true;
    } else setNombreError("");
    if (!apellido) {
      setApellidoError("Apellido es obligatorio");
      hasErrors = true;
    } else setApellidoError("");
    if (!validateEmail(email)) {
      setEmailError("Dirección de correo inválida");
      hasErrors = true;
    } else setEmailError("");
    if (!direccion) {
      setDireccionError("Dirección es obligatoria");
      hasErrors = true;
    } else setDireccionError("");
    if (!validatePassword(password)) {
      setPasswordError(
        "La contraseña debe iniciar con Mayúscula y tener al menos 5 caracteres"
      );
      hasErrors = true;
    } else setPasswordError("");
    if (password !== confirmPassword) {
      setConfirmPasswordError("Las contraseñas no coinciden");
      hasErrors = true;
    } else setConfirmPasswordError("");

    if (hasErrors) return;

    try {
      const response = await fetch("https://technogymback.onrender.com/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          apellido,
          email,
          password,
        }),
      });

      if (!response.ok) throw new Error("Error al registrar el usuario");

      const data = await response.json();

      // 🔥 Limpia cualquier sesión vieja antes de seguir
      localStorage.clear();
      sessionStorage.clear();

      Swal.fire({
        title: "Usuario registrado con éxito",
        icon: "success",
        confirmButtonText: "Aceptar",
      });

      localStorage.clear();
      sessionStorage.clear();
      navigate("/login");

      // limpiar formulario
      setNombre("");
      setApellido("");
      setEmail("");
      setDireccion("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Error en la petición:", error);
      Swal.fire({
        title: "Error al registrar usuario",
        text: "El email ya está registrado o hubo un error de servidor.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  return (
    <div className={customCss.padreForm}>
      <form className={customCss.formCreate} onSubmit={handleSubmit}>
        <h2>Crear Cuenta</h2>
        <div className={customCss.nombre}>
          <label className={customCss.tittleInput}>Nombre:</label>
          <input
            type="text"
            placeholder="Ingrese su nombre"
            onChange={handleNombreChange}
            className={`${customCss.inpForm} ${
              nombreError ? customCss.errorInput : ""
            }`}
          />
          {nombreError && <ErrorMessageCreate message={nombreError} />}
        </div>

        <div className={customCss.apellido}>
          <label className={customCss.tittleInput}>Apellido:</label>
          <input
            type="text"
            placeholder="Ingrese su apellido"
            onChange={handleApellidoChange}
            className={`${customCss.inpForm} ${
              apellidoError ? customCss.errorInput : ""
            }`}
          />
          {apellidoError && <ErrorMessageCreate message={apellidoError} />}
        </div>

        <div className={customCss.correo}>
          <label className={customCss.tittleInput}>Correo electronico:</label>
          <input
            type="text"
            placeholder="Ingrese su correo electronico"
            onChange={handleEmailChange}
            className={`${customCss.inpForm} ${
              emailError ? customCss.errorInput : ""
            }`}
          />
          {emailError && <ErrorMessageCreate message={emailError} />}
        </div>

        <div className={customCss.direccion}>
          <label className={customCss.tittleInput}>Dirección:</label>
          <input
            type="text"
            placeholder="Ingrese su direccion"
            onChange={handleDireccionChange}
            className={`${customCss.inpForm} ${
              direccionError ? customCss.errorInput : ""
            }`}
          />
          {direccionError && <ErrorMessageCreate message={direccionError} />}
        </div>

        <div className={customCss.contraseña}>
          <label className={customCss.tittleInput}>Contraseña:</label>
          <div className={customCss.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Ingrese su contraseña"
              onChange={(e) => setPassword(e.target.value)}
              className={`${customCss.inpFormPassword} ${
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
          {passwordError && <ErrorMessageCreate message={passwordError} />}
        </div>

        <div className={customCss.contraseña}>
          <label className={customCss.tittleInput}>Verificar Contraseña:</label>
          <div className={customCss.passwordWrapper}>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Verifique su contraseña"
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${customCss.inpFormPassword} ${
                confirmPasswordError ? customCss.errorInput : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={customCss.eyeButton}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {confirmPasswordError && (
            <ErrorMessageCreate message={confirmPasswordError} />
          )}
        </div>
        <button className={customCss.btnCrear} type="submit">
          Crear
        </button>
      </form>
    </div>
  );
};

export default Create;
