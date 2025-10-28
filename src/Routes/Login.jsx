import React, { useEffect, useState } from 'react'
import customCss from './Login.module.css'
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../Components/ErrorMessage';
import Swal from 'sweetalert2';

const Login = () => {
   const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [serverError, setServerError] = useState(''); // Para manejar errores desde el servidor
  const navigate = useNavigate();

  // const { setShowButtons, setLoggedUser , token} = useContext(BotonContext);

  // useEffect(() => {
  //   setShowButtons(false);

  //   return () => {
  //     setShowButtons(true);
  //   };
  // }, [setShowButtons]);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    if (password.length < 5 || /^[a-z]/.test(password)) {
        return false;
    }
    return true;
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasErrors = false;

    if (!validateEmail(email)) {
      setEmailError('Dirección de correo inválida');
      hasErrors = true;
    } else {
      setEmailError('');
    }

    if (!validatePassword(password)) {
      setPasswordError('Contraseña inválida');
      hasErrors = true;
    } else {
      setPasswordError('');
    }

    if (!hasErrors) {
      try {
        const response = await fetch('http://localhost:8080/api/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            email,
            password,
          }),
        });

        if (!response.ok) {
          throw new Error('Error al iniciar sesión');
        }

        const data = await response.json();
        console.log('Usuario autenticado:', data);
        setLoggedUser(data);
        localStorage.setItem("loggedUser", JSON.stringify(data));
        setShowButtons(false);
        navigate("/");

        // Redirigir al usuario a otra página o guardar el token, etc.
        Swal.fire({
          title: 'Inicio de sesión exitoso',
          icon: 'success',
          confirmButtonText: 'Aceptar'
        });
        setServerError('');  // Limpiar error del servidor si todo fue exitoso

      } catch (error) {
        console.error('Error en la petición:', error);
        setServerError('Error al iniciar sesión. Por favor, revisa tus credenciales.');
      }
    }
  };


  return (
    <div className={customCss.loginContainer}>
      <form className={customCss.loginBox} onSubmit={handleSubmit}>
        <h2 className={customCss.title}>Iniciar sesión</h2>

        <div className={customCss.email}>
            <label>Email:</label>
                <input 
                    type="email"
                    placeholder='Ingrese su email' 
                    onChange={handleEmailChange}
                    className={`${customCss.inpForm} ${emailError ? customCss.errorInput : ''}`}
          />
        </div>

        <div className={customCss.Password}>
          <div className={customCss.olvPass}>
            <label>Contraseña:</label>
            <a href='#' className={customCss.contraseña}>¿Olvidaste tu contraseña?</a>
            </div>
            <input 
                type="password"
                placeholder='Ingrese su contraseña' 
                onChange={handlePasswordChange}
                className={`${customCss.inpForm} ${passwordError ? customCss.errorInput : ''}`}
          />
        </div>
        {serverError && <ErrorMessage message={serverError} />}

        <div>
          <button type='submit' className={customCss.btnLogin}>
          Ingresa
          </button>

          <p className={customCss.registerText}>
            ¿No tenes cuenta? <a href="#">Registrate</a>
          </p>

          <div className={customCss.separator}>
            <span></span> o continua con <span></span>
          </div>
          
          <button className={customCss.googleBtn}>
            <img src="./g-logo.png" alt="google"></img>
            with Google
          </button>
          </div>            
      </form>
    </div>
  )
}

export default Login
