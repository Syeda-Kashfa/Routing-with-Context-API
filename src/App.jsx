import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import "./App.css";
import { useContext } from 'react';
import { BrowserRouter,Routes, Route, Link } from 'react-router-dom'
import { GlobalContext } from './Context/Context';
const App = () => {
     const { state, dispatch } = useContext(GlobalContext);
   const handleClick=()=>{
    dispatch({
      type:"TOGGLE_THEME"
    })
   }
  return (
   <>
   <BrowserRouter>
  <div className={`container-fluid ${state.theme== true? "dark" : "light"}`}>
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
         </div>

  
   </BrowserRouter>
   </>
  )
}

export default App