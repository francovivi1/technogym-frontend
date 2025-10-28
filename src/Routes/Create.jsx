import React, { useEffect, useState } from 'react'
import customCss from './Create.module.css'
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../Components/ErrorMessage';

const Create = () => {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [direccion, setDireccion] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [nombreError, setNombreError] = useState('');
    const [apellidoError, setApellidoError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [direccionError, setDireccionError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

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

        // Validación de campos
        let hasErrors = false;
        if (!nombre) {
            setNombreError('Nombre es obligatorio');
            hasErrors = true;
        } else {
            setNombreError('');
        }

        if (!apellido) {
            setApellidoError('Apellido es obligatorio');
            hasErrors = true;
        } else {
            setApellidoError('');
        }

        if (!validateEmail(email)) {
            setEmailError('Dirección de correo inválida');
            hasErrors = true;
        } else {
            setEmailError('');
        }

        if (!direccion) {
            setDireccionError('Dirección es obligatoria');
            hasErrors = true;
        } else {
            setDireccionError('');
        }

        if (!validatePassword(password)) {
            setPasswordError('La contraseña debe iniciar con Mayúscula y debe contener al menos 5 caracteres');
            hasErrors = true;
        } else {
            setPasswordError('');
        }

        if (password !== confirmPassword) {
            setConfirmPasswordError('Las contraseñas no coinciden');
            hasErrors = true;
        } else {
            setConfirmPasswordError('');
        }

        if (hasErrors) return;

        // Si no hay errores, se hace la petición al backend
        try {
            const username = nombre + " " + apellido;
            const response = await fetch('http://localhost:3000', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    email,
                    direccion,
                    password,
                }),
            });

            if (!response.ok) {
                throw new Error('Error al registrar el usuario');
            }

            const data = await response.json();
            console.log('Usuario registrado:', data);
            navigate("/login");

            // Puedes limpiar el formulario si el registro fue exitoso
            setNombre('');
            setApellido('');
            setEmail('');
            setDireccion('');
            setPassword('');
            setConfirmPassword('');
            Swal.fire({
                title: 'Usuario registrado con exíto',
                icon: 'success',
                confirmButtonText: 'Aceptar'
              });
        } catch (error) {
            console.error('Error en la petición:', error);
            console.error('Hubo un error al registrar el usuario.')
            alert('Ya hay un usuario registrado con el mismo email. Cambialo por otro email.');
        }
    };


  return (
    <div className={customCss.padreForm}>
        <form className={customCss.formCreate} onSubmit={handleSubmit}>
            <h2>Crear Cuenta</h2>
            <div className={customCss.nombre}>
                <label>Nombre:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su nombre' 
                    onChange={handleNombreChange}
                    className={`${customCss.inpForm} ${nombreError ? customCss.errorInput : ''}`}
                    />
                    {nombreError && <ErrorMessage message={nombreError} />}
            </div>

            <div className={customCss.apellido}>
                <label>Apellido:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su apellido'
                    onChange={handleApellidoChange}
                    className={`${customCss.inpForm} ${apellidoError ? customCss.errorInput : ''}`}
                    />
                    {apellidoError && <ErrorMessage message={apellidoError} />}
            </div>

            <div className={customCss.correo}>
                <label>Correo electronico:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su correo electronico'
                    onChange={handleEmailChange}
                    className={`${customCss.inpForm} ${emailError ? customCss.errorInput : ''}`}
                    />
                    {emailError && <ErrorMessage message={emailError} />}
            </div>

            <div className={customCss.direccion}>
                <label>Dirección:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su direccion'
                    onChange={handleDireccionChange}
                    className={`${customCss.inpForm} ${direccionError ? customCss.errorInput : ''}`}
                    />
                    {direccionError && <ErrorMessage message={direccionError} />}
            </div>

            <div className={customCss.contraseña}>
                <label>Contraseña:</label>
                <input 
                    type="text"
                    placeholder='Ingrese su contraseña'
                    onChange={handlePasswordChange}
                    className={`${customCss.inpForm} ${passwordError ? customCss.errorInput : ''}`}
                    />
                    {passwordError && <ErrorMessage message={passwordError} />}
            </div>

            <div className={customCss.contraseña}>
                <label>Verificar Contraseña:</label>
                <input 
                    type="text"
                    placeholder='Verifique su contraseña' 
                    onChange={handleConfirmPasswordChange}
                    className={`${customCss.inpForm} ${confirmPasswordError ? customCss.errorInput : ''}`}/>
                    {confirmPasswordError && <ErrorMessage message={confirmPasswordError} />}
            </div>
            <button className={customCss.btnCrear} type='submit'>Crear</button>
        </form>
      
    </div>
  )
}

export default Create
