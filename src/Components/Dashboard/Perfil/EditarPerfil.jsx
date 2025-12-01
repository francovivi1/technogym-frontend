import React, { useState, useContext } from "react";
import axios from "axios";
import customCss from "./EditarPerfil.module.css";
import { AuthContext } from "../../../context/AuthContext";
import Swal from "sweetalert2";

const EditarPerfil = ({ usuario, onVolver, onUsuarioActualizado }) => {
  const { token } = useContext(AuthContext);

  const [form, setForm] = useState({
    nombre: usuario.nombre,
    apellido: usuario.apellido,
    genero: usuario.genero || "",
  });

  const [passwords, setPasswords] = useState({
    anterior: "",
    nueva: "",
    repetir: "",
  });

  const [avatarFile, setAvatarFile] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePassChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  // SUBIR FOTO (solo si el usuario selecciona una)
  const handleAvatarUpload = async () => {
    if (!avatarFile) return;

    const data = new FormData();
    data.append("avatar", avatarFile);

    await axios.post("http://localhost:3000/users/me/avatar", data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
  };

  // ACTUALIZAR PERFIL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.genero) {
      Swal.fire({
        title: "Porfavor seleccione un genero antes de guardar los cambios",
        icon: "error",
        confirmButtonText: "Aceptar",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    try {
      // Actualizar los datos básicos
      await axios.put(
        "http://localhost:3000/users/me",
        {
          nombre: form.nombre,
          apellido: form.apellido,
          genero: form.genero,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      await handleAvatarUpload();

      // Obtener usuario actualizado del backend
      const resFinal = await axios.get("http://localhost:3000/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Actualizar el estado del usuario en el padre
      if (onUsuarioActualizado) onUsuarioActualizado(resFinal.data);

      Swal.fire({
        title: "Perfil actualizado correctamente",
        icon: "success",
        confirmButtonText: "Aceptar",
        timer: 1500,
        showConfirmButton: false,
      });
      onVolver();
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Error al actualizar el perfil",
        icon: "Error",
        confirmButtonText: "Aceptar",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  // CAMBIAR CONTRASEÑA
  const handlePasswordSubmit = async (e) => {
  e.preventDefault();

  const nueva = passwords.nueva;

  const regex = /^[A-Z].{5,}$/;

  if (!regex.test(nueva)) {
    Swal.fire({
      title: "La contraseña no es válida",
      html: `
        Debe cumplir:
        <br>✔ Comenzar con una letra mayúscula
        <br>✔ Tener al menos 6 caracteres
      `,
      icon: "error",
      confirmButtonText: "Aceptar",
    });
    return;
  }

  if (passwords.nueva !== passwords.repetir) {
    Swal.fire({
      title: "Las contraseñas no coinciden",
      icon: "error",
      confirmButtonText: "Aceptar",
      timer: 1500,
      showConfirmButton: false,
    });
    return;
  }

  try {
    await axios.patch(
      "http://localhost:3000/users/me/password",
      {
        oldPassword: passwords.anterior,
        newPassword: passwords.nueva,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    Swal.fire({
      title: "Contraseña actualizada correctamente",
      icon: "success",
      confirmButtonText: "Aceptar",
      timer: 1500,
      showConfirmButton: false,
    });

    setPasswords({ anterior: "", nueva: "", repetir: "" });

  } catch (err) {
    console.error(err);
    Swal.fire({
      title: err.response?.data?.message || "Error al actualizar la contraseña",
      icon: "error",
      confirmButtonText: "Aceptar",
    });
  }
};

  return (
    <div className={customCss.container}>
      {/* ------------------------ PERFIL ------------------------ */}
      <form onSubmit={handleSubmit} className={customCss.perfilForm}>
        <h3>Perfil</h3>

        {/* SUBIR AVATAR */}
        <label className={customCss.labelNombre}>Foto de Perfil</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setAvatarFile(e.target.files[0])}
          className={customCss.inpFotoPerfil}
        />

        <div className={customCss.grid}>
          <div>
            <label className={customCss.labelNombre}>Nombre *</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} className={customCss.inpEdit} />
          </div>

          <div>
            <label className={customCss.labelApellido}>Apellido *</label>
            <input
              name="apellido"
              value={form.apellido}
              onChange={handleChange}
              className={customCss.inpEdit}
            />
          </div>

          {/* EMAIL BLOQUEADO */}
          <div>
            <label className={customCss.labelEmail}>Email *</label>
            <input
              value={usuario.email}
              readOnly
              disabled
              style={{ background: "#e5e5e5", cursor: "not-allowed" }}
            />
          </div>

          <div>
            <label className={customCss.labelGen}>Género</label>
            <select name="genero" value={form.genero} onChange={handleChange} className={customCss.selectInp}>
              <option value="">Seleccionar</option>
              <option value="MASCULINO">Masculino</option>
              <option value="FEMENINO">Femenino</option>
              <option value="OTRO">Otro</option>
            </select>
          </div>
        </div>

        <button type="submit" className={customCss.saveButton}>
          Guardar Perfil
        </button>
      </form>

      {/* ------------------------ CONTRASEÑA ------------------------ */}
      <form onSubmit={handlePasswordSubmit} className={customCss.passwordCard}>
        <h4>Restablecer Contraseña</h4>

        <input
          type="password"
          name="anterior"
          placeholder="Contraseña Anterior"
          value={passwords.anterior}
          onChange={handlePassChange}
          className={customCss.inpEdit}
        />
        <input
          type="password"
          name="nueva"
          placeholder="Contraseña Nueva"
          value={passwords.nueva}
          onChange={handlePassChange}
          className={customCss.inpEdit}
        />
        <input
          type="password"
          name="repetir"
          placeholder="Repetir Contraseña"
          value={passwords.repetir}
          onChange={handlePassChange}
          className={customCss.inpEdit}
        />

        <button type="submit" className={customCss.saveButtonpswrd}>
          Guardar Contraseña
        </button>
      </form>
    </div>
  );
};

export default EditarPerfil;
