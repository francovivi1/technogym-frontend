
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
import Home from './Routes/Home'
import Facturacion from './Components/Facturacion'
import Testimonios from './Components/Testimonios'
import Planes from './Routes/Planes'
import PanelLogged from './Routes/PanelLogged'

function App() {


  return (
    <div>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/planes' element={<Planes/>} />
          <Route path='/register' element={<Create/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/admin' element={<PanelAdmin/>} />
          <Route path='/inicio' element={<PanelLogged/>} />
        </Routes>
        <Footer/>
      </div>
  )
}

export default App
