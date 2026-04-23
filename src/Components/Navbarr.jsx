
import { Link } from 'react-router-dom'
import Logo from "../assets/Logo.png";
import React, { useContext } from "react";
import { GlobalContext } from '../Context/Context';
import "../App.css";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md"




const Navbarr = () => {
   const { state, dispatch } = useContext(GlobalContext);
   const handleClick=()=>{
    dispatch({
      type:"TOGGLE_THEME"
    })
   }
  return (
   <>
   <nav className="container-fluid navbar navbar-expand-lg bgClr ">
  <div className="container-fluid ">
    <a className="navbar-brand" href="#"><img src={Logo} alt="" /></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse  clr" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0  ">
        <li className="nav-item">
          <Link className="nav-link active clr" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link clr" to="/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link clr" to="/contact">Contact</Link>
        </li>
        
     
      </ul>
      {state.theme== true? <MdDarkMode className='myTheme' onClick={handleClick}/>:<MdLightMode className='myTheme' onClick={handleClick}/>}
      
    </div>
  </div>
</nav>
   </>
  )
}

export default Navbarr