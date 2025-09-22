import React from 'react'
import customCss from './Slider.module.css'

const Slider = () => {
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
            <button className={customCss.comenzarAhora}>Comenzar Ahora</button>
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
