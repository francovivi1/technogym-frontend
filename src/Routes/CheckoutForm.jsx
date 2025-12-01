import React, { useEffect, useState } from "react";
import customCss from "./CheckoutForm.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ErrorMessage from "../Components/ErrorMessage";

const CheckoutForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [metodoPago, setMetodoPago] = useState("mercadoPago"); // solo queda MP
  const [paymentResult, setPaymentResult] = useState(null); // 'success' | 'error' | null
  const [paymentInfo, setPaymentInfo] = useState(null); // info opcional retornada
  const [saving, setSaving] = useState(false);
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [terminosError, setTerminosError] = useState("");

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
  });

  const steps = [
    "Confirmar plan",
    "Datos personales",
    "Método de pago",
    "Confirmación final",
  ];

  const plan = location.state?.plan;

  // Si entran directo sin plan, devuelvo a membresia
  useEffect(() => {
    if (!plan) {
      navigate("/planes");
    }
  }, [plan, navigate]);

  useEffect(() => {
    async function verificarPlan() {
      const token = sessionStorage.getItem("token");
      if (!token) return;

      const res = await fetch("http://localhost:3000/users/me/plan", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      // Tiene plan ACTIVO → bloquear checkout
      if (data.miembro === true && data.estado === "activo") {
        alert(
          `Ya tenés un plan activo (${data.plan.nombre}). Tenés que cancelarlo desde "Dashboard > Perfil > Administrar Plan para cambiar de plan.`
        );
      }
    }

    verificarPlan();
  }, []);
  //--------------------------------------------------------------------------------------------------

  // Leer query param `result` que pone MercadoPago al volver
  useEffect(() => {
    const result = new URLSearchParams(location.search).get("result");
    const pref =
      new URLSearchParams(location.search).get("preference_id") || null;
    const payment_id =
      new URLSearchParams(location.search).get("payment_id") || null;

    if (result) {
      // ir al step 4 y mostrar resultado
      setPaymentResult(result); // 'success' o 'error'
      setPaymentInfo({ preference_id: pref, payment_id });
      setStep(4);
    }
  }, [location.search]);

  // fecha max = hoy para evitar futuras
  const todayStr = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  // Guardar datos del usuario (PUT /users/me) antes del pago
  const saveUserData = async (token) => {
    try {
      const res = await fetch("http://localhost:3000/users/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Error guardando datos de usuario");
      }

      return await res.json();
    } catch (err) {
      throw err;
    }
  };

  // Flujo Mercado Pago: guardar usuario -> crear contratacion -> crear preferencia -> redirigir a init_point
  const handleMercadoPago = async () => {
    let hasErrors = false;
    if (!aceptaTerminos) {
      setTerminosError(
        "Debes aceptar los términos y condiciones para continuar."
      );
      hasErrors = true;
    } else {
      setTerminosError("");
    }

    if (hasErrors) return;

    if (!plan) {
      console.error("No plan provided");
      navigate("/planes");
      return;
    }

    const token = sessionStorage.getItem("token");

    if (!token) {
      // si no está logueado
      navigate("/login");
      return;
    }

    setSaving(true);

    try {
      await saveUserData(token);
      //  Crear contratacion
      const createContr = await fetch(
        `http://localhost:3000/contrataciones/contratar/${plan.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!createContr.ok) {
        const errorText = await createContr.text();

        if (errorText.includes("Ya tenés un plan activo")) {
          alert(
            "Ya tenés un plan activo. Debés cancelarlo antes de contratar uno nuevo."
          );
          navigate("/administrar-plan");
          return;
        }

        throw new Error("Error creando contratación");
      }

      const contrJson = await createContr.json();

      const contratacionId = contrJson.id || contrJson.contratacion?.id; // si viene con mensaje

      if (!contratacionId) {
        throw new Error("No se recibió ID de contratación");
      }

      // 3) Crear preferencia de pago en backend
      // Le enviamos success/failure/pending que apunten a este frontend con ?result=...
      const origin = window.location.origin;
      const successUrl = `${origin}/checkout-pago?result=success`;
      const failureUrl = `${origin}/checkout-pago?result=error`;
      const pendingUrl = `${origin}/checkout-pago?result=pending`;

      const res = await fetch(
        `http://localhost:3000/contrataciones/${contratacionId}/contratar`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            nombre: form.nombre,
            email: form.email,
            telefono: form.telefono,
            provincia: form.provincia,
            localidad: form.localidad,
            nacimiento: form.nacimiento,
            codigoPostal: form.codigoPostal,
            calle: form.calle,
            numero: form.numero,
            piso: form.piso,
            departamento: form.departamento,

            backUrls: {
              success: successUrl,
              failure: failureUrl,
              pending: pendingUrl,
            },
          }),
        }
      );

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Error creando preferencia de pago");
      }

      const data = await res.json();

      // backend debe devolver init_point
      if (data.init_point) {
        // redirigir a MercadoPago
        window.location.href = data.init_point;
      } else {
        // si backend devuelve directamente preference id / url en otra propiedad
        if (data.redirectUrl) {
          window.location.href = data.redirectUrl;
        } else {
          throw new Error("Respuesta inesperada del servidor de pagos");
        }
      }
    } catch (error) {
      console.error("Error al iniciar el pago:", error);
      // mostrar step 4 con error
      setPaymentResult("error");
      setStep(4);
    } finally {
      setSaving(false);
    }
  };

  // Reintentar: volver al step 3
  const handleRetry = () => {
    setPaymentResult(null);
    setPaymentInfo(null);
    setStep(3);
    // limpiar query string para evitar que vuelva a detectarlo
    const url = new URL(window.location.href);
    url.searchParams.delete("result");
    url.searchParams.delete("payment_id");
    url.searchParams.delete("preference_id");
    window.history.replaceState({}, "", url.toString());
  };

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:3000/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((u) => {
        setForm((prev) => ({
          ...prev,
          nombre: u.nombre,
          email: u.email,
        }));
      });
  }, []);
  return (
    <div className={customCss.checkoutContainer}>
      <div className={customCss.logo}>
        <Link to="/">
          <img src="/logo.png" alt="Logo" className={customCss.headerImg} />
        </Link>
      </div>
      <h2 className={customCss.titleH2}>
        Finalizá tu suscripción al plan <br /> {plan?.nombre ?? "Pro"}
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
        {/* STEP 1: Confirmar plan */}
        {step === 1 && plan && (
          <div className={customCss.planCard}>
            <h3 className={customCss.titulo}>{plan.nombre}</h3>
            <h4 className={customCss.precio}>
              ${plan.precio} <span>/ Mes</span>
            </h4>

            <ul className={customCss.planFeatures}>
              {plan.caracteristicas?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* STEP 2: Datos personales */}
        {step === 2 && (
          <div className={customCss.planCard}>
            <h4>Datos personales</h4>
            <form
              className={customCss.formGrid}
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label>Nombre completo</label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  readOnly
                  disabled
                />
              </div>
              <div>
                <label>Correo electrónico</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  readOnly
                  disabled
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
                  min="1900-01-01"
                  max={todayStr}
                />
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: Dirección + Método de pago (solo Mercado Pago) */}
        {step === 3 && (
          <div className={customCss.planCard}>
            <h4>Dirección de cobro</h4>
            <form
              className={customCss.formGrid}
              onSubmit={(e) => e.preventDefault()}
            >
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

            <h3 className={customCss.titlePago}>Forma de pago</h3>

            <div className={customCss.metodoPagoFancy}>
              <div className={customCss.mercadoPagoHeader}>
                <img
                  src="/mp.png"
                  alt="Mercado Pago"
                  className={customCss.mpIcon}
                />
                <p className={customCss.continuarPago}>
                  Continuar con el pago seguro
                </p>
              </div>

              <button
                type="button"
                onClick={handleMercadoPago}
                className={customCss.mercadoPagoBtnFancy}
                disabled={saving}
              >
                {saving ? "Iniciando pago..." : "Pagar con Mercado Pago"}
              </button>
            </div>

            <div className={customCss.checkboxRow}>
              <input
                type="checkbox"
                id="terms"
                checked={aceptaTerminos}
                onChange={(e) => {
                  setAceptaTerminos(e.target.checked);
                  if (e.target.checked) setTerminosError(""); // limpiar error
                }}
                className={`${customCss.checkbox} ${
                  terminosError ? customCss.errorInput : ""
                }`}
              />

              <label htmlFor="terms" className={customCss.labelTerms}>
                Acepto los{" "}
                <a href="/terminos" target="__blank">
                  términos y condiciones
                </a>
              </label>
            </div>

            {terminosError && <ErrorMessage message={terminosError} />}
          </div>
        )}

        {/* STEP 4: Confirmación final */}
        {step === 4 && (
          <div className={customCss.planCard}>
            {paymentResult === "success" ? (
              <>
                <h4>¡Pago exitoso!</h4>
                <p>
                  Tu suscripción al plan <strong>{plan?.nombre}</strong> fue
                  aprobada.
                </p>

                {paymentInfo?.preference_id && (
                  <p>
                    Código de preferencia:{" "}
                    <strong>{paymentInfo.preference_id}</strong>
                  </p>
                )}
                {paymentInfo?.payment_id && (
                  <p>
                    ID de pago: <strong>{paymentInfo.payment_id}</strong>
                  </p>
                )}

                <div style={{ marginTop: 16 }}>
                  <button
                    className={customCss.continue}
                    onClick={() => navigate("/dashboard")}
                  >
                    Ir al panel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4>El pago no pudo completarse</h4>
                <p className={customCss.errorPago}>
                  Hubo un problema procesando el pago. Podés intentar
                  nuevamente.
                </p>

                <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                  <button className={customCss.backBtn} onClick={handleRetry}>
                    ← Volver y reintentar
                  </button>
                  <button
                    className={customCss.continue}
                    onClick={() => navigate("/planes")}
                  >
                    Volver a planes
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* --- BOTONES --- */}
      <div className={customCss.buttons}>
        {step > 1 && step < 4 && (
          <button onClick={prevStep} className={customCss.backBtn}>
            ← Atrás
          </button>
        )}
        {step < 3 && (
          <button onClick={nextStep} className={customCss.continue}>
            Continuar →
          </button>
        )}
      </div>
    </div>
  );
};

export default CheckoutForm;
