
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
import Slider from './Components/Slider'
import PublicLayout from './Layouts/PublicLayout'
import Planes from './Routes/Planes'
import PrivateLayout from './Layouts/PrivateLayout'
import PanelLogged from './Routes/PanelLogged'
import siSentisQue from './Components/siSentisQue'
import Programa from './Components/Programa'
import Membresia from './Components/Membresia'




function App() {


  return (
    <div>
        <Routes>
          {/* Rutas publicas */}
          <Route element={<PublicLayout/>}>
            <Route path='/' element={<Home/>} />
            <Route path='/planes' element={<Planes/>} />
            <Route path='/register' element={<Create/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/admin' element={<PanelAdmin/>} />
          </Route>

          {/* Rutas privadas */}
          <Route element={<PrivateLayout/>}>
            <Route path='/dashboard' element={<PanelLogged/>} />
          </Route>
        </Routes>
      </div>
  )
}

export default App
