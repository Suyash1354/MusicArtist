import React, { useRef } from 'react'
import { Navbar } from './componets/Navbar'
import Home from './pages/Home'
import Albums from './pages/Albums'
import Latest from './pages/Latest'
import Popular from './pages/Popular'


const App = () => {
  const navbarRef = useRef(null);

  

  return (
    <div className='min-h-screen bg-[#E5E2DD] overflow-hidden '>
      <Navbar ref={navbarRef}/>
      <Home navbarRef={navbarRef}/>
      <Albums/>
     <Latest/>
     <Popular/> 
    </div>
  )
}

export default App