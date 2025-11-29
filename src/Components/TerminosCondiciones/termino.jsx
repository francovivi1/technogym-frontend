import React from "react";
import styles from "./TerminosModal.module.css";

export default function TerminosModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className={customCss.overlay} onClick={onClose}>
      <div className={customCss.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Términos y Condiciones</h2>

        <p>
          Bienvenido a TechGym. Al continuar con el proceso de suscripción,
          usted declara haber leído, comprendido y aceptado íntegramente los
          Términos y Condiciones del servicio. Dichos términos regulan el
          acceso, uso, obligaciones de las partes, políticas de facturación,
          renovación automática, cancelación y limitaciones de responsabilidad.
          Recomendamos revisar detenidamente toda la información antes de
          confirmar la suscripción, ya que la aceptación de estos términos
          constituye un acuerdo legalmente vinculante entre el usuario y
          TechGym.
        </p>

        <ul>
          <li>El usuario podrá cancelar su suscripción cuando lo desee.</li>
          <li>El pago se realiza mediante Mercado Pago.</li>
          <li>No ofrecemos reembolsos por períodos ya abonados.</li>
          <li>El contenido premium no debe compartirse con terceros.</li>
        </ul>

        <button className={customCss.closeBtn} onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
}
