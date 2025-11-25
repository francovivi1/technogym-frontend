import React, { useState } from "react";
import customCss from "./CheckoutForm.module.css";

const CheckoutForm = () => {
  const [step, setStep] = useState(1);
  const [metodoPago, setMetodoPago] = useState("");
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    nacimiento: "",
    codigoPostal: "",
    provincia: "",
    localidad: "",
    departamento: "",
    calle: "",
    numero: "",
    piso: "",
    numeroTarjeta: "",
    dni: "",
    nombreTitular: "",
    cvv: "",
    vencimiento: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const steps = [
    "Confirmar plan",
    "Datos personales",
    "Método de pago",
    "Confirmación final",
  ];

  // ⚠️ Ajustá estos valores reales según tu contexto
  
  const plan = { id: 1, nombre: "Pro" };

  const handleMercadoPago = async () => {
    const token = sessionStorage.getItem("token");
  console.log("Token JWT usado para autorización:", token);
    try {
      // 1️⃣ Crear Contratación
      console.log(token)
      const resContr = await fetch(
        `http://localhost:3000/contrataciones/contratar/${plan.id}`,
        
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const contratacion = await resContr.json();

      console.log(token)
      // 2️⃣ Crear preferencia de pago
      const res = await fetch(
        "http://localhost:3000/payments/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            contratacionId: contratacion.id,
            nombre: form.nombre,
            email: form.email,
            telefono: form.telefono,
            codigoPostal: form.codigoPostal,
            provincia: form.provincia,
            localidad: form.localidad,
          }),
        }
      );

      const data = await res.json();
      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        console.error("Respuesta inesperada:", data);
      }
    } catch (error) {
      console.error("Error al iniciar el pago:", error);
    }
  };

  return (
    <div className={customCss.checkoutContainer}>
      <h2 className={customCss.titleH2}>
        Finalizá tu suscripción al plan <br /> Pro
      </h2>
      <p className={customCss.subtitle}>
        Completá los datos para procesar el pago.
      </p>

      {/* --- STEPS --- */}
      <div className={customCss.steps}>
        {steps.map((label, index) => {
          const number = index + 1;
          const isActive = step === number;
          const isCompleted = step > number;

          return (
            <div key={index} className={customCss.stepWrapper}>
              {index < steps.length - 1 && (
                <div
                  className={`${customCss.line} ${
                    isCompleted
                      ? customCss.lineCompleted
                      : customCss.linePending
                  }`}
                ></div>
              )}

              <div
                className={`${customCss.numberWrapper} ${
                  isActive
                    ? customCss.active
                    : isCompleted
                    ? customCss.completed
                    : ""
                }`}
              >
                <span className={customCss.number}>{number}</span>
                {isActive && <div className={customCss.activeBlur}></div>}
              </div>

              <p
                className={`${customCss.label} ${
                  isActive ? customCss.labelActive : customCss.labelInactive
                }`}
              >
                {label}
              </p>
            </div>
          );
        })}
      </div>

      {/* --- CONTENIDO SEGÚN PASO --- */}
      <div className={customCss.stepContent}>
        {step === 1 && (
          <div className={customCss.planCard}>
            <h4>Pro</h4>
            <p className={customCss.price}>$35.000 / Mes</p>
            <ul>
              <li>
                <span className={customCss.spanLi}>✓</span> Mejorá tu vida con
                guía + nutrición personalizada
              </li>
              <li>
                <span className={customCss.spanLi}>✓</span> Acceso completo a
                rutinas personalizadas
              </li>
            </ul>
          </div>
        )}

        {step === 2 && (
          <div className={customCss.planCard}>
            <h4>Datos personales</h4>
            <form className={customCss.formGrid}>
              <div>
                <label>Nombre completo</label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label>Correo electrónico</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label>Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Ej: +54 11 5555-5555"
                />
              </div>
              <div>
                <label>Fecha de nacimiento</label>
                <input
                  type="date"
                  name="nacimiento"
                  value={form.nacimiento}
                  onChange={handleChange}
                />
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className={customCss.planCard}>
            <h4>Dirección de cobro</h4>
            <form className={customCss.formGrid}>
              <input
                type="text"
                name="codigoPostal"
                value={form.codigoPostal}
                onChange={handleChange}
                placeholder="Código postal"
              />
              <div className={customCss.provLoc}>
                <input
                  type="text"
                  name="provincia"
                  value={form.provincia}
                  onChange={handleChange}
                  placeholder="Provincia"
                />
                <input
                  type="text"
                  name="localidad"
                  value={form.localidad}
                  onChange={handleChange}
                  placeholder="Localidad"
                />
              </div>
              <input
                type="text"
                name="departamento"
                value={form.departamento}
                onChange={handleChange}
                placeholder="Departamento"
              />
              <input
                type="text"
                name="calle"
                value={form.calle}
                onChange={handleChange}
                placeholder="Calle"
              />
              <div className={customCss.numPiso}>
                <input
                  type="text"
                  name="numero"
                  value={form.numero}
                  onChange={handleChange}
                  placeholder="Número"
                  className={customCss.num}
                />
                <input
                  type="text"
                  name="piso"
                  value={form.piso}
                  onChange={handleChange}
                  placeholder="Piso"
                />
              </div>
            </form>

            {/* 👉 MÉTODO DE PAGO */}
            <h3 className={customCss.titlePago}>Forma de pago</h3>
            <div className={customCss.metodoPago}>
              <label>Elegí tu método de pago</label>
              <select
                value={metodoPago}
                onChange={(e) => setMetodoPago(e.target.value)}
                className={customCss.selectMetodo}
              >
                <option value="">Seleccionar...</option>
                <option value="mercadoPago">Mercado Pago</option>
                <option value="tarjeta">Tarjeta manual</option>
              </select>

              {metodoPago === "mercadoPago" && (
                <button
                  type="button"
                  onClick={handleMercadoPago}
                  className={customCss.mercadoPagoBtn}
                >
                  Pagar con Mercado Pago
                </button>
              )}
            </div>

            {/* 👉 inputs de tarjeta (solo si elige "tarjeta") */}
            {metodoPago === "tarjeta" && (
              <form className={customCss.formGrid}>
                <input
                  type="text"
                  name="numeroTarjeta"
                  value={form.numeroTarjeta}
                  onChange={handleChange}
                  placeholder="Número de tarjeta"
                />
                <input
                  type="text"
                  name="dni"
                  value={form.dni}
                  onChange={handleChange}
                  placeholder="DNI"
                />
                <div className={customCss.nombreCvv}>
                  <input
                    type="text"
                    name="nombreTitular"
                    value={form.nombreTitular}
                    onChange={handleChange}
                    placeholder="Nombre del titular"
                  />
                  <input
                    type="text"
                    name="cvv"
                    value={form.cvv}
                    onChange={handleChange}
                    placeholder="CVV"
                    className={customCss.cvv}
                  />
                </div>
                <input
                  type="text"
                  name="vencimiento"
                  value={form.vencimiento}
                  onChange={handleChange}
                  placeholder="Vencimiento (MM/AA)"
                />
              </form>
            )}

            <div className={customCss.checkboxRow}>
              <input
                type="checkbox"
                id="terms"
                className={customCss.checkbox}
              />
              <label htmlFor="terms" className={customCss.labelTerms}>
                Acepto los <a href="#">términos y condiciones</a>
              </label>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className={customCss.planCard}>
            <h4>Confirmación final</h4>
            <p>
              Revisá tus datos y confirmá tu suscripción al plan <b>Pro</b>.
            </p>
          </div>
        )}
      </div>

      {/* --- BOTONES --- */}
      <div className={customCss.buttons}>
        {step > 1 && (
          <button onClick={prevStep} className={customCss.backBtn}>
            ← Atrás
          </button>
        )}
        {step < 4 ? (
          <button onClick={nextStep} className={customCss.continue}>
            Continuar →
          </button>
        ) : (
          <button className={customCss.confirm}>Finalizar compra</button>
        )}
      </div>
    </div>
  );
};

export default CheckoutForm;
