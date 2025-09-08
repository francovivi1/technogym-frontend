import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'

function App() {
 

  return (
    <div>
        { <Header/>
        /*<Routes>
          /*<Route path='/' element={<Home/>} />
          <Route path='/register' element={<Create/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/admin' element={<PanelAdmin/>} />
        sd</Routes> */}
        
        <Footer/>
      </div>
  )
}

export default App
