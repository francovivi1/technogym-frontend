import React from "react";
import customCss from "./Termino.module.css";

export default function TerminosPage() {
  return (
    <div className={customCss.pageContainer}>
      <h2>Términos y Condiciones</h2>

      <p>
        Bienvenido a TechGym. Al continuar con el proceso de suscripción,
        usted declara haber leído, comprendido y aceptado íntegramente los
        Términos y Condiciones del servicio...
      </p>

      <ul>
        <li>El usuario podrá cancelar su suscripción cuando lo desee.</li>
        <li>El pago se realiza mediante Mercado Pago.</li>
        <li>No ofrecemos reembolsos por períodos ya abonados.</li>
        <li>El contenido premium no debe compartirse con terceros.</li>
      </ul>
    </div>
  );
}