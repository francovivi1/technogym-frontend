
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Create from './Routes/Create'
import Contact from './Routes/Contact'
import Login from './Routes/Login'
import PanelAdmin from './Routes/PanelAdmin'
import Home from './Routes/Home'
import PublicLayout from './Layouts/PublicLayout'
import Planes from './Routes/Planes'
import PrivateLayout from './Layouts/PrivateLayout'
import PanelLogged from './Routes/PanelLogged'
<<<<<<< HEAD
=======
import siSentisQue from './Components/siSentisQue'
import Programa from './Components/Programa'
import Membresia from './Components/Membresia'
>>>>>>> 27763ac63c9436290a332fc710c6312b9e15477c
import Nutricion from './Components/Dashboard/Nutricion';
import RecetasDetail from './Components/RecetasDetail'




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
            <Route path='/dashboard/nutricion' element={<Nutricion/>}/>
            <Route path='/dashboard/recetas/:id' element={<RecetasDetail/>}/>
          </Route>
        </Routes>
      </div>
  )
}

export default App
