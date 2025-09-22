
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
<<<<<<< HEAD
import Slider from './Components/Slider'
=======
import Facturacion from './Components/Facturacion'
import Testimonios from './Components/Testimonios'
import Planes from './Routes/Planes'
import PanelLogged from './Routes/PanelLogged'
import PublicLayout from './Layouts/PublicLayout'
import PrivateLayout from './Layouts/PrivateLayout'
>>>>>>> fac38fd8ea8d4052f4ca44738c3e39d31768b896

function App() {


  return (
    <div>
<<<<<<< HEAD
        <Header/>
        <Slider/>
        <PreguntasFre/>
=======
>>>>>>> fac38fd8ea8d4052f4ca44738c3e39d31768b896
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
