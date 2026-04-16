import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import "./App.css";
import { BrowserRouter,Routes, Route, Link } from 'react-router-dom'

const App = () => {
  return (
   <>
   <BrowserRouter>
  
         <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

  
   </BrowserRouter>
   </>
  )
}

export default App