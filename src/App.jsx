import React, { useRef } from 'react'
import { Navbar } from './componets/Navbar'
import Home from './pages/Home'
import Albums from './pages/Albums'
import Speical from './pages/Speical'

const App = () => {
  const navbarRef = useRef(null);

  

  return (
    <div className='min-h-screen bg-[#E5E2DD] '>
      <Navbar ref={navbarRef}/>
      <Home navbarRef={navbarRef}/>
      <Albums/>
      <Speical/>
    </div>
  )
}

export default App