import React from 'react'
import WhatsAppBoton from '../Components/WhatsAppBoton'
import Caminos from '../Components/Caminos'
import PreguntasFre from '../Components/PreguntasFre'
import Slider from '../Components/Slider'
import SiSentisQue from '../Components/siSentisQue'
import Programa from '../Components/Programa'
import customCss from "./Home.module.css"


const Home = () => {
  return (
    <div className={customCss.padreTodo}>
        <Slider/>
        <SiSentisQue/>
        <Programa/>
        <Caminos/>
        <PreguntasFre/>
      <WhatsAppBoton/>
    </div>
  )
}

export default Home
