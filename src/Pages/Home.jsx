import React from 'react'
import Navbarr from '../Components/Navbarr'
import heroImg from '../assets/img1.png'
import Footerr from '../Components/Footerr'

const Home = () => {
  return (
    < >
    <Navbarr/>
    <div className="container col-xxl-12 px-4 py-1">
      <h1></h1> <div className="row flex-lg-row-reverse align-items-center g-5 py-2"> <div className="col-12 col-sm-12 col-lg-7"> <img src={heroImg} className="d-block mx-lg-auto img-fluid" alt="Bootstrap Themes"   loading="lazy"/> </div> <div className="col-lg-5"><h6 className='headingClr'>Best Destinations around the world </h6><h1 className="display-5 fw-bold mainHead  lh-1 mb-3">Travel, enjoy <br/> and live a new<br/> and full life</h1> <p className="lead">Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p> <div className="d-grid gap-2 d-md-flex justify-content-md-start btN"> <button type="button" className="btn myBtn1  px-4 me-md-2">Find out more</button> <button type="button" className="btn myBtn  px-4">Play demo</button> </div> </div> </div> </div>
      <Footerr/>
    </>
  )
}

export default Home