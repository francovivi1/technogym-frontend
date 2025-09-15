
import './App.css'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Create from './Routes/Create'
import Contact from './Routes/Contact'
import Login from './Routes/Login'
import Header from './Components/Header'
import PanelAdmin from './Routes/PanelAdmin'
import Caminos from './Components/Caminos'
import PreguntasFre from './Components/PreguntasFre'
import Slider from './Components/Slider'

function App() {


  return (
    <div>
        <Header/>
        <Slider/>
        <PreguntasFre/>
        <Routes>
          <Route path='/' element={<Caminos/>} />
          {/* <Route path='/' element={<Home/>} /> */}
          <Route path='/register' element={<Create/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/admin' element={<PanelAdmin/>} />
        </Routes>
        <Footer/>
      </div>
  )
}

export default App
