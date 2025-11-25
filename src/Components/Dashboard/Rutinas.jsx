import React, { useEffect, useState } from 'react';
import customCss from './Rutinas.module.css';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { useNavigate } from "react-router-dom";

const Rutinas = () => {
  const [rutinas, setRutinas] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    axios.get("http://localhost:3000/rutinas")
      .then(res => setRutinas(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={customCss.padre}>
      <div className={customCss.header}>
        <h2>Explora rutinas</h2>
        <div className={customCss.filtrado}>
          <input type="search" placeholder="🔎 Buscar por musculo" />
          <select>
            <option>Duración</option>
            <option>Breve</option>
            <option>Casual</option>
            <option>Intensa</option>
          </select>
          <select name="Nivel" id="nivel">
            <option>Nivel</option>
            <option>Principiante</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>
        </div>
        <h3>Planes destacados</h3>
      </div>
      
      {/* CARRUSEL DE RUTINAS */}
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        // navigation
        // grabCursor={true}
        loop={false}
        className={customCss.swiper}
      >
        {rutinas.map((rutina) => (
          <SwiperSlide key={rutina.id}>
            <div className={customCss.card}>
              <img
                src={`http://localhost:3000${rutina.imagen}`}
                alt={rutina.nombre}
              />
              <h3>{rutina.nombre}</h3>
              <p>{rutina.duracion} min</p>
              <p>{rutina.nivel}</p>
              <button onClick={() => navigate(`/rutinas/${rutina.id}`)}>
  Ver rutina
</button>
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