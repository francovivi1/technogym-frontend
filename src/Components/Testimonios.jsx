import React from 'react'
import customCss from './Testimonios.module.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


import { testimonios } from "../utils/testimonios"

const Testimonios = () => {

 const handleClick = () => {
  window.scrollTo({
    top: 0,           // arriba de todo
    behavior: 'smooth' // scroll suave
  });
};

  return (
    <section className={customCss.section}>
      <div className={customCss.titles}>
        <h6 className={customCss.subtitulo}>Testimonios</h6>
        <h3 className={customCss.titulo}>Queridos por Nuestros Consumidores</h3>
      </div>
      <div className={customCss.wrapper}>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          pagination={{
            clickable: true }}
          loop={true} // loop infinito
          autoplay={{
            delay: 2500, // velocidad del autoplay
            disableOnInteraction: false, // sigue después de interactuar
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className={customCss.container}
        >
          {testimonios.map((t, index) => (
            <SwiperSlide key={index}>
              <div className={customCss.card}>
                <div className={customCss.icon}><img src="./clip.png" alt="clip" /></div>
                <p className={customCss.text}>“{t.text}”</p>
                <div className={customCss.userInfo}>
                  <img src={t.img} alt={t.name} className={customCss.userImg} />
                  <div className={customCss.userDetails}>
                    <span className={customCss.userName}>{t.name}</span>
                    <span className={customCss.userPlan}>{t.plan}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={customCss.empezah}>
        <p>Listo para unirte al team?</p>
        <button onClick={handleClick}>Empezá hoy</button>
      </div>
    </section>
  );
};

export default Testimonios;