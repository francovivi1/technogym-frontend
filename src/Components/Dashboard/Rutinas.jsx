import React, { useEffect, useState } from 'react';
import customCss from './Rutinas.module.css';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

const Rutinas = () => {
  const [rutinas, setRutinas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroDuracion, setFiltroDuracion] = useState("Todas");
  const [filtroNivel, setFiltroNivel] = useState("Todas");

  useEffect(() => {
    axios.get("http://localhost:3000/rutinas")
      .then(res => setRutinas(res.data))
      .catch(err => console.error(err));
  }, []);

  const rutinasFiltradas = rutinas.filter((rut) => {
    const matchBusqueda =
      rut.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (rut.musculo?.toLowerCase() || "").includes(busqueda.toLowerCase());

    const matchDuracion =
      filtroDuracion === "Todas" ||
      (filtroDuracion === "Breve" && rut.duracion <= 20) ||
      (filtroDuracion === "Casual" && rut.duracion > 20 && rut.duracion <= 45) ||
      (filtroDuracion === "Intensa" && rut.duracion > 45);

    const matchNivel =
      filtroNivel === "Todas" || rut.nivel === filtroNivel;

    return matchBusqueda && matchDuracion && matchNivel;
  });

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

          <select
            value={filtroDuracion}
            onChange={(e) => setFiltroDuracion(e.target.value)}
          >
            <option value="Todas">Duración</option>
            <option value="Breve">Breve</option>
            <option value="Casual">Casual</option>
            <option value="Intensa">Intensa</option>
          </select>

          <select
            value={filtroNivel}
            onChange={(e) => setFiltroNivel(e.target.value)}
          >
            <option value="Todas">Nivel</option>
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>

        <h3>Planes destacados</h3>
      </div>
      
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        loop={false}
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
              <p>{rutina.duracion} min</p>
              <p>{rutina.nivel}</p>
              <button>Ver rutina</button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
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