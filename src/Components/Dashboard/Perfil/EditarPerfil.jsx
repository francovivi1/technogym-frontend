import React, { useState } from "react";
import styles from "./EditarPerfil.module.css";

const EditarPerfil = ({ usuario, onVolver }) => {
  const [form, setForm] = useState({
    nombre: usuario.nombre,
    apellido: usuario.apellido,
    email: usuario.email,
    genero: usuario.genero,
  });

  const [passwords, setPasswords] = useState({
    anterior: "",
    nueva: "",
    repetir: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePassChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos actualizados:", form);
    // axios.put("/api/usuario", form);
    onVolver();
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.nueva !== passwords.repetir) {
      alert("Las contraseñas no coinciden");
      return;
    }
    console.log("Contraseña actualizada:", passwords);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.perfilForm}>
        <h3>Perfil</h3>
        <div className={styles.grid}>
          <div>
            <label>Nombre *</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} />
          </div>
          <div>
            <label>Apellido *</label>
            <input
              name="apellido"
              value={form.apellido}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Email *</label>
            <input name="email" value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label>Género</label>
            <select name="genero" value={form.genero} onChange={handleChange}>
              <option>Masculino</option>
              <option>Femenino</option>
              <option>Otro</option>
            </select>
          </div>
        </div>

        <button type="submit" className={styles.saveButton}>
          Guardar Perfil
        </button>
      </form>

      <form onSubmit={handlePasswordSubmit} className={styles.passwordCard}>
        <h4>Restablecer Contraseña</h4>
        <input
          type="password"
          name="anterior"
          placeholder="Contraseña Anterior"
          value={passwords.anterior}
          onChange={handlePassChange}
        />
        <input
          type="password"
          name="nueva"
          placeholder="Contraseña Nueva"
          value={passwords.nueva}
          onChange={handlePassChange}
        />
        <input
          type="password"
          name="repetir"
          placeholder="Repetir Contraseña"
          value={passwords.repetir}
          onChange={handlePassChange}
        />
        <button type="submit" className={styles.saveButtonpswrd}>
          Guardar Contraseña
        </button>
      </form>
    </div>
  );
};

export default EditarPerfil;
