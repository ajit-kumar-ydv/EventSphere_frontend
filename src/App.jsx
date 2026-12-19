import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router'
import {House} from 'lucide-react'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <div>
      <House/>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>HOME</h1>} />
        <Route path = "*" element={<NotFound/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App