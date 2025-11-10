import React from "react";
import customCss from "./Cuenta.module.css";

const Cuenta = ({ usuario, onEditar }) => {
 

  const avatar = usuario?.avatar || "/avatar-default.png";

  return (
    <div className={customCss.card}>
      <div className={customCss.fotoPerfil}>
        <div className={customCss.avatar}>
          <img src={usuario.fotoPerfil} alt="foto-perfil" />
        </div>
        <h4>
          {usuario?.nombre} {usuario?.apellido}
        </h4>
      </div>

      <div className={customCss.info}>
        <div>
          <p className={customCss.label}>Nombre</p>
          <p>{usuario?.nombre}</p>
        </div>

        <div>
          <p className={customCss.label}>Email *</p>
          <p>{usuario?.email}</p>
        </div>

        <div>
          <p className={customCss.label}>Género</p>
          <p>{usuario?.genero || "No especificado"}</p>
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