import React, { useContext, useEffect, useState } from "react";
import customCss from "./Rutinas.module.css";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Select from "react-select";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Rutinas = () => {
  const [rutinas, setRutinas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroDuracion, setFiltroDuracion] = useState("Todas");
  const [filtroNivel, setFiltroNivel] = useState("Todas");
  const [verTodoMobile, setVerTodoMobile] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/rutinas")
      .then((res) => setRutinas(res.data))
      .catch((err) => console.error(err));
  }, []);

  const rutinasFiltradas = rutinas.filter((rut) => {
    const matchBusqueda =
      rut.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (rut.musculo?.toLowerCase() || "").includes(busqueda.toLowerCase());

    const matchDuracion =
      filtroDuracion === "Todas" ||
      (filtroDuracion === "Breve" && rut.duracion <= 20) ||
      (filtroDuracion === "Casual" &&
        rut.duracion > 20 &&
        rut.duracion <= 45) ||
      (filtroDuracion === "Intensa" && rut.duracion > 45);

    const matchNivel = filtroNivel === "Todas" || rut.nivel === filtroNivel;

    return matchBusqueda && matchDuracion && matchNivel;
  });

  const verDetalle = (rutina) => {
  const isUserPro = user?.plan === "pro";

  if (rutina.esPro && !isUserPro) {
    return navigate("/prolock");
  }

  navigate(`/rutinas/${rutina.id}`);
};
  

  return (
    <div className={customCss.padre}>
      <div className={customCss.header}>
        <h2>Explora rutinas</h2>

        <div className={customCss.filtrado}>
          <input
            type="search"
            placeholder="🔎 Buscar por musculo o nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <Select
            options={[
              { value: "Todas", label: "Duración" },
              { value: "Breve", label: "Breve" },
              { value: "Casual", label: "Casual" },
              { value: "Intensa", label: "Intensa" },
            ]}
            value={{
              value: filtroDuracion,
              label: filtroDuracion === "Todas" ? "Duración" : filtroDuracion,
            }}
            onChange={(op) => setFiltroDuracion(op.value)}
            classNamePrefix="select"
            className={customCss.selectReact}
          />

          <Select
            options={[
              { value: "Todas", label: "Nivel" },
              { value: "Principiante", label: "Principiante" },
              { value: "Intermedio", label: "Intermedio" },
              { value: "Avanzado", label: "Avanzado" },
            ]}
            value={{
              value: filtroNivel,
              label: filtroNivel === "Todas" ? "Nivel" : filtroNivel,
            }}
            onChange={(op) => setFiltroNivel(op.value)}
            classNamePrefix="select"
            className={customCss.selectReact}
          />
        </div>

        <h3>Planes destacados</h3>
      </div>

      {/* ---- MOBILE: CARRUSEL + BOTÓN VER TODO ---- */}
      <div className={customCss.mobileOnly}>
        {!verTodoMobile && (
          <>
            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1.2}
              className={customCss.swiper}
            >
              {rutinasFiltradas.map((rutina) => (
                <SwiperSlide key={rutina.id}>
                  <div className={customCss.card}>
                    <img
                      src={`http://localhost:3000${rutina.imagen}`}
                      alt={rutina.nombre}
                    />
                    <h3>{rutina.nombre}</h3>
                    <p>
                      {rutina.duracion} min • {rutina.nivel}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              className={customCss.verTodoBtn}
              onClick={() => setVerTodoMobile(true)}
            >
              Ver todas las rutinas
            </button>
          </>
        )}

        {verTodoMobile && (
          <div className={customCss.grid}>
            {rutinasFiltradas.map((rutina) => (
              <div className={customCss.card} key={rutina.id}>
                <img src={`http://localhost:3000${rutina.imagen}`} alt="" />
                <h3>{rutina.nombre}</h3>
              </div>
            ))}

            <button
              className={customCss.volverBtn}
              onClick={() => setVerTodoMobile(false)}
            >
              Volver
            </button>
          </div>
        )}
      </div>

      {/* ---- DESKTOP: GRID COMPLETO ---- */}
      <div className={customCss.desktopGrid}>
  {rutinasFiltradas.map((rutina) => {
    const isPro = rutina.esPro;
    const isUserPro = user?.plan === "pro";

    const link = isPro && !isUserPro
      ? `/prolock`
      : `/rutinas/${rutina.id}`;

    return (
      <div
  key={rutina.id}
  className={`${customCss.card} ${isPro ? customCss.cardPro : ""}`}
  onClick={() => verDetalle(rutina)}
>
  <img src={`http://localhost:3000${rutina.imagen}`} alt={rutina.nombre} />

  {isPro && !isUserPro && (
    <div className={customCss.proBadge}>PRO 🔒</div>
  )}

  <div className={customCss.cardOverlay}>
    <h3>{rutina.nombre}</h3>
    <p>{rutina.duracion} min • {rutina.nivel}</p>
  </div>
</div>
    );
  })}
</div>
    </div>
  );
};

export default Rutinas;

/*
post para rutinas

{
  "nombre": "Pecho y tríceps",
  "duracion": 45,
  "nivel": "Intermedio",
  "imagen": "/img/pecho.jpg"
}
  */
