import React, { useState } from "react";
import customCss from "./Contact.module.css";
import axios from "axios";
import { API_URL } from "../api";

const Contact = () => {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [estado, setEstado] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstado("Enviando...");

    try {
      const res = await axios.post(`${API_URL}/contact`, form);
      if (res.data.success) {
        setEstado("Mensaje enviado correctamente.");
        setForm({
          nombre: "",
          apellido: "",
          email: "",
          telefono: "",
          mensaje: "",
        });
      } else {
        setEstado("Error al enviar el mensaje.");
      }
    } catch (err) {
      console.error(err);
      setEstado("Error de conexión.");
    }
  };

  return (
    <div className={customCss.padreForm}>
      <form onSubmit={handleSubmit} className={customCss.formContact}>
        <h2>Contactanos</h2>

        <div className={customCss.nombre}>
          <label className={customCss.tittleInput}>Nombre:</label>
          <input
            type="text"
            name="nombre"
            placeholder="Ingrese su Nombre"
            value={form.nombre}
            onChange={handleChange}
            className={customCss.inpForm}
            required
          />
        </div>

        <div className={customCss.apellido}>
          <label className={customCss.tittleInput}>Apellido:</label>
          <input
            type="text"
            name="apellido"
            placeholder="Ingrese su apellido"
            value={form.apellido}
            onChange={handleChange}
            className={customCss.inpForm}
            required
          />
        </div>

        <div className={customCss.correo}>
          <label className={customCss.tittleInput}>Correo electronico:</label>
          <input
            type="email"
            name="email"
            placeholder="Ingrese su Correo electrónico"
            value={form.email}
            onChange={handleChange}
            className={customCss.inpForm}
            required
          />
        </div>

        <div className={customCss.telefono}>
          <label className={customCss.tittleInput}>Telefono:</label>
          <input
            type="text"
            name="telefono"
            placeholder="Ingrese su Teléfono"
            value={form.telefono}
            onChange={handleChange}
            className={customCss.inpForm}
          />
        </div>

        <div className={customCss.mensaje}>
          <label className={customCss.tittleInput}>Mensaje:</label>
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            value={form.mensaje}
            onChange={handleChange}
            className={customCss.inpForm}
            required
          />
        </div>

        <button type="submit" className={customCss.btnEnviar}>
          Enviar
        </button>
        {estado && <p className={customCss.confirmacion}>{estado}</p>}
      </form>
    </div>
  );
};

export default Contact;
