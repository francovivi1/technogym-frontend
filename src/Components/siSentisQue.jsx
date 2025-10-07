import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import customCss from './SiSentisQue.module.css';
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { data } from "../utils/siSentisQue";

const SiSentisQue = () => {
    return (
        <section className={customCss.section}>
            <span className={customCss.bigText}>Not progress.</span>
            
            {/* Cabecera con título y flechas */}
            <div className={customCss.header}>
                <h2 className={customCss.title}>Si sentis que</h2>
                <div className="swiper-button-wrapper">
                    <div className="swiper-button-prev"></div>
                    <div className="swiper-button-next"></div>
                </div>
            </div>

            <Swiper
                modules={[Navigation]}
                loop={true}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                className={customCss.mySwiper}
                spaceBetween={20}
                slidesPerView={4}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className={customCss.card}>
                            <img src={item.img} className={customCss.icon} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default SiSentisQue;
