import React from 'react'
import customCss from './Slider.module.css'
import { useNavigate } from 'react-router-dom';

const Slider = () => {
  const navigate = useNavigate();

   const handleClick = () => {
    navigate("/planes"); 
    window.scrollTo({
     top: 0,           // arriba de todo
  });
};

  return (
    <div>
      <section className={customCss.slider}>
        <div className={customCss.textContainer}>
            <h1 className={customCss.title}>
                Logra tu cuerpo <br /> soñado
            </h1>
            <p className={customCss.textSubtitle}>
                Programa exclusivo para gente que verdaderamente busca un cambio fisico.
            </p>
            <button className={customCss.comenzarAhora} onClick={handleClick}>Comenzar Ahora</button>
        </div>

        <div className={customCss.imagenContainer}>
            <span className={customCss.textImg}>Fitness</span>
            <img
                src="./hombreFitness.png"
                alt="Hombre Fitness"
                className={customCss.image}/>
        </div>
      </section>
    </div>
)
}

          

export default Slider
