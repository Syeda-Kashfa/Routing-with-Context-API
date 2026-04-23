import React from 'react'
import Navbarr from '../Components/Navbarr'
import IMG1 from "../assets/world1.png"
import IMG2 from '../assets/world2.jpg'
import IMG3 from '../assets/world3.png'
import Footerr from '../Components/Footerr'

const About = () => {
  return (
    <>
    <Navbarr/>
    <div className="card-group   mt-5">
  <div className="card Clr">
    <img src={IMG1} className="card-img-top " alt="..."/>
   
  </div>
  <div className="card">
    <img src={IMG2} className="card-img-top" alt="..."/>
   
  </div>
  <div className="card">
    <img src={IMG3} className="card-img-top" alt="..."/>
   
  </div>
</div>
<Footerr/>
    </>
  )
}

export default About