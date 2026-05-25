import React from 'react'
import { Navbar } from './componets/Navbar'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='min-h-screen bg-[#E5E2DD]'>
      <Navbar/>
      <Home/>
    </div>
  )
}

export default App