import React from 'react'
import WhatsAppBoton from '../Components/WhatsAppBoton'
import Caminos from '../Components/Caminos'
import PreguntasFre from '../Components/PreguntasFre'
import Slider from '../Components/Slider'

const Home = () => {
  return (
    <div>
        <Slider/>
        <Caminos/>
        <PreguntasFre/>
      <WhatsAppBoton/>
    </div>
  )
}

export default Home
