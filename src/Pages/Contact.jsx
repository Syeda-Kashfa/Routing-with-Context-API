import React from 'react'
import Navbarr from '../Components/Navbarr'
import Footerr from '../Components/Footerr'
import IMG1 from "../assets/world1.png"
import IMG2 from '../assets/world2.jpg'
import IMG3 from '../assets/world3.png'
import '../App.css'

const Contact = () => {
  return (
    <>
    <Navbarr/>
    <div className="container card-group">
  <div className="card mt-3 myImg">
    <img src={IMG1} className="card-img-top " alt="..."/>
    <div className="card-body p-0 m-0">
      <h5 className="card-title">Card title</h5>
      <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
      <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
  <div className="card mt-3 myImg">
    <img src={IMG2} className="card-img-top" alt="..."/>
    <div className="card-body">
      <h5 className="card-title">Card title</h5>
      <p className="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
      <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
  <div className="card mt-3  myImg">
    <img src={IMG3} className="card-img-top" alt="..."/>
    <div className="card-body">
      <h5 className="card-title">Card title</h5>
      <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.</p>
      <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
</div>
    <Footerr/>
    </>
  )
}

export default Contact