import React from 'react'
import { Navbar } from './componets/Navbar'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='min-h-screen bg-[#EEEEEE]'>
      <Navbar/>
      <Home/>
    </div>
  )
}

export default App