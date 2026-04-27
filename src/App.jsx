import { useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Weather from './pages/Weather';


function App() {
  const apiKey = 'a7b896aeec41435998d12057262704';


  return (
    <>
     <NavBar/>
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/contact" element={<Contact />} />
     </Routes>

    </>
  )
}

export default App
