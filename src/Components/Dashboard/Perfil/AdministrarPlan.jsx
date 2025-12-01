import React, { useEffect, useState } from "react";
import axios from "axios";
import customCss from "./AdministrarPlan.module.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AdministrarPlan = () => {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Cargar info del plan del usuario
  const cargarInfo = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const res = await axios.get("http://localhost:3000/users/me/plan", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setInfo(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error cargando plan", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarInfo();
  }, []);

  if (loading) return <p>Cargando...</p>;

  const hoy = new Date();

  // Manejo click para unirse o continuar pago pendiente
  const handleClick = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/contrataciones/mis-planes",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const pendiente = res.data.find(
        (c) => c.estado === "pendiente" || c.estado === "PENDING"
      );

      if (pendiente) {
        navigate("/checkout-pago", { state: { plan: pendiente.plan } });
        return;
      }

      navigate("/planes");
    } catch (err) {
      console.error("Error al verificar contrataciones", err);
      navigate("/planes");
    }
  };

  // Cancelar contratación pendiente
  const eliminarPendiente = async (id) => {
    if (!id) {
      Swal.fire({
        title: "Error",
        text: "No se encontró la contratación pendiente.",
        icon: "error",
      });
      return;
    }

    const confirm = await Swal.fire({
      title: "¿Cancelar contratación?",
      text: "Si cancelás, deberás iniciar el proceso nuevamente.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cancelar",
      cancelButtonText: "No",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = sessionStorage.getItem("token");

      const res = await fetch(
        `http://localhost:3000/contrataciones/cancelar/${id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Error eliminando contratación");

      Swal.fire({
        title: "Cancelada",
        text: "La contratación pendiente fue cancelada.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

      cargarInfo();
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: "No se pudo cancelar la contratación.",
        icon: "error",
      });
    }
  };

  // Cancelar plan activo
  const cancelarPlan = async () => {
    const confirm = await Swal.fire({
      title: "¿Cancelar tu plan?",
      text: "Conservarás el acceso hasta la fecha de vencimiento del ciclo ya pagado.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cancelar",
      cancelButtonText: "No",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = sessionStorage.getItem("token");
      const contratacionId = info.id_contratacion;

      const res = await fetch(
        `http://localhost:3000/contrataciones/cancelar/${contratacionId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) throw new Error("No se pudo cancelar");

      const json = await res.json();

      Swal.fire({
        title: "Plan cancelado",
        text: `Tu plan seguirá activo hasta el ${new Date(
          json.planExpira
        ).toLocaleDateString()}`,
        icon: "success",
      });

      cargarInfo();
    } catch (err) {
      Swal.fire("Error", "No se pudo cancelar el plan.", "error");
    }
  };

  // Cambiar plan (mostrar mensaje que debe cancelar primero)
  const cambiarPlan = () => {
    const fechaFin = info.planExpira
      ? new Date(info.planExpira).toLocaleDateString()
      : "-";

    Swal.fire({
      title: "No podés cambiar de plan todavía",
      text: `Primero debés cancelar tu plan actual. Seguirá activo hasta: ${fechaFin}.`,
      icon: "info",
    });
  };

  // Casos para mostrar vistas diferentes
  if (!info || (info.miembro === false && info.estado !== "pendiente")) {
    // Usuario sin plan (gratuito)
    return (
      <div className={customCss.container}>
        <div className={customCss.card}>
          <div className={customCss.info}>
            <div className={customCss.header}>
              <img src="/logo.png" alt="logo" className={customCss.logo} />
              <h4>TcnGym</h4>
            </div>

            <p className={customCss.noMiembro}>
              <img
                src="./cruzRoja.png"
                alt="icono-error"
                className={customCss.iconoError}
              />
              <strong>No eres miembro de TcnGym</strong>
            </p>

            <p className={customCss.texto}>
              Únete a TcnGym y ten acceso a todas nuestras <br />
              increíbles funciones y Rutinas/Recetas creadas <br />
              por nuestro equipo. ¡Te esperamos!
            </p>
          </div>

          <button className={customCss.btnAzul} onClick={handleClick}>
            Únete a TcnGym
          </button>
        </div>
      </div>
    );
  }

  if (info.estado === "pendiente") {
    // Pago pendiente
    return (
      <div className={customCss.container}>
        <div className={customCss.card}>
          <div className={customCss.info}>
            <div className={customCss.header}>
              <img src="/logo.png" alt="logo" className={customCss.logo} />
              <h4>TcnGym</h4>
            </div>

            <p className={customCss.noMiembro}>
              <img
                src="./cruzRoja.png"
                alt="icono-error"
                className={customCss.iconoError}
              />
              <strong>Tu pago está pendiente</strong>
            </p>

            <p className={customCss.texto}>
              Detectamos una contratación pendiente. <br />
              Cuando el pago se confirme podrás acceder a todas las funciones.
            </p>

            <button
              className={customCss.btnRojo}
              onClick={() => eliminarPendiente(info.id_contratacion)}
              style={{ marginTop: "15px" }}
            >
              Cancelar esta contratación
            </button>
          </div>

          <button className={customCss.btnAzul} onClick={handleClick}>
            Continuar con el pago
          </button>
        </div>
      </div>
    );
  }

  // Plan activo
  const fechaInicio = info.fechaInicio
    ? new Date(info.fechaInicio).toLocaleDateString()
    : "-";
  const fechaFin = info.planExpira
    ? new Date(info.planExpira).toLocaleDateString()
    : "-";

  return (
    <div className={customCss.container}>
      <div className={customCss.card}>
        <div className={customCss.info}>
          <div className={customCss.header}>
            <img src="/logo.png" alt="logo" className={customCss.logo} />
            <h4>TcnGym</h4>
          </div>

          <p className={customCss.activo}>
            <img
              src="./cruzVerde.png"
              alt="cruz-verde"
              className={customCss.iconoOk}
            />
            <strong>Tu plan está activo</strong>
          </p>

          {info.estado === "cancelado" && (
            <p
              className={customCss.texto}
              style={{ color: "#ff5555", marginTop: "10px" }}
            >
              Tu plan fue cancelado. Seguirá activo hasta{" "}
              <strong>{fechaFin}</strong> y no se renovará.
            </p>
          )}

          <p className={customCss.texto}>
            Suscripción: <strong>{info?.plan?.nombre ?? "-"}</strong>
            <br />
            Contratado el: <strong>{fechaInicio}</strong>
            <br />
            Vence el: <strong>{fechaFin}</strong>
          </p>
        </div>

        <div className={customCss.botones}>
          <button className={customCss.btnRojo} onClick={cancelarPlan}>
            Cancelar Plan
          </button>
          <button className={customCss.btnAzul} onClick={cambiarPlan}>
            Cambiar Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdministrarPlan;