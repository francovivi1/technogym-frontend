import './App.css'
import { Routes, Route } from "react-router-dom";
import Create from './Routes/Create'
import Contact from './Routes/Contact'
import Login from './Routes/Login'
import PanelAdmin from './Routes/PanelAdmin'
import Home from './Routes/Home'
import PublicLayout from './Layouts/PublicLayout'
import Planes from './Routes/Planes'
import PrivateLayout from './Layouts/PrivateLayout'
import PanelLogged from './Routes/PanelLogged'
import Nutricion from './Components/Dashboard/Nutricion';
import RecetasDetail from './Components/RecetasDetail'
import ForgotPassword from './Routes/ForgotPassword';
import ResetPassword from './Routes/ResetPassword';
import CheckoutForm from './Routes/CheckoutForm';
import PlanGratuito from './Components/Dashboard/Planes/PlanGratuito';
import PlanPro from './Components/Dashboard/Planes/PlanPro';
import ProLock from './Components/Dashboard/Planes/ProLock';
import TerminosCondiciones from './Components/TerminosCondiciones';


function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route element={<PublicLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/planes' element={<Planes />} />
        <Route path='/register' element={<Create />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/admin' element={<PanelAdmin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path='/terminos' element={<TerminosCondiciones/>} />
      </Route>

      {/* Rutas privadas */}
      <Route element={<PrivateLayout />}>
        <Route path='/dashboard' element={<PanelLogged />} />
        <Route path='/dashboard/nutricion' element={<Nutricion />} />
        <Route path='/recetas/:id' element={<RecetasDetail />} />
        {/* RUTA DINÁMICA PARA RETOMAR CONTRATACIÓN */}
        <Route path='/checkout/:id' element={<CheckoutForm />} />

        {/* Si esta ruta la usás, la dejás también */}
        <Route path='/checkout-pago' element={<CheckoutForm />} />
        
        <Route path='/rutinas/:id' element={<PlanGratuito />} />
        <Route path="/plan-pro/:id" element={<PlanPro />} />
        <Route path="/prolock" element={<ProLock />} />
      </Route>
    </Routes>
  );
}

export default App;
