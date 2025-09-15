import React from 'react'
import customCss from './Slider.module.css'

const Slider = () => {
  return (
    <div>
      <section className={customCss.Slider}>
        <div className={customCss.textContainer}>
            <h1 className={customCss.title}>
                Logra tu cuerpo <br /> soñado
            </h1>
        </div>
      </section>
    </div>
  )
}

export default Slider
