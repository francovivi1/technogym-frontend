import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Create from './Routes/Create'
import Contact from './Routes/Contact'

function App() {
 

  return (
    <div>
        {/* {<Header/> */}
        <Routes>
          {/* <Route path='/' element={<Home/>} /> */}
          <Route path='/register' element={<Create/>} />
          <Route path='/contact' element={<Contact/>} />
          {/* <Route path='/login' element={<Login/>} />
          <Route path='/admin' element={<PanelAdmin/>} /> */}
        </Routes>
        
        <Footer/>
      </div>
  )
}

export default App
