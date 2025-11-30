import React from "react";
import styles from "./ProLock.module.css";
import { useNavigate } from "react-router-dom";

export default function ProLock() {
  const navigate = useNavigate();

  const volver = () => {
    navigate("/dashboard"); 
  };

  return (
    <div className={styles.container}>
      
      <div className={styles.card}>
        <button className={styles.volver} onClick={volver}>
        ← Volver
      </button>
        <h1 className={styles.title}>Contenido exclusivo PRO</h1>

        <p className={styles.lockInfo}>
          <span className={styles.lockIcon}>🔒</span>
          Solo los miembros PRO pueden acceder a esta rutina.
        </p>

        <h2 className={styles.subtitle}>Beneficios del Plan PRO</h2>

        <ul className={styles.list}>
          <li>Acceso a TODAS las rutinas premium</li>
          <li>Nuevos entrenamientos cada semana</li>
          <li>Planes avanzados por objetivo</li>
          <li>Soporte prioritario</li>
          <li>Calculadora calorica</li>
          <li>Planes nutricionales</li>
        </ul>

        <button
          className={styles.btn}
          onClick={() => navigate("/planes")}
        >
          Obtener Plan PRO
        </button>

        <div className={styles.loginArea}>
          <span>¿Ya tenés un plan PRO?</span>{" "}
          <button className={styles.loginBtn} onClick={() => navigate("/login")}>
            Iniciá sesión
          </button>
        </div>
      </div>
    </div>
  );
}
