import React from "react";
import customCss from "./Cuenta.module.css";

const Cuenta = ({ usuario, onEditar }) => {
  return (
    <div className={customCss.card}>
      <div className={customCss.fotoPerfil}>
        <div className={customCss.avatar}>
          {usuario.avatar ? (
            <img src={usuario.avatar} alt="foto-perfil" />
          ) : (
            <div className={customCss.placeholder}>✓</div>
          )}
        </div>
        <h4>
          {usuario.nombre} {usuario.apellido}
        </h4>
      </div>

      <div className={customCss.info}>
        <div>
          <p className={customCss.label}>Nombre</p>
          <p>{usuario.nombre}</p>
        </div>
        <div>
          <p className={customCss.label}>Email *</p>
          <p>{usuario.email}</p>
        </div>
        <div>
          <p className={customCss.label}>Género</p>
          <p>{usuario.genero}</p>
        </div>
        <div>
          <p className={customCss.label}>Contraseña</p>
          <p>********</p>
        </div>
      </div>

      <button className={customCss.editButton} onClick={onEditar}>
        Editar Perfil
      </button>
    </div>
  );
};

export default Cuenta;
