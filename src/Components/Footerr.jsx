import React from 'react'
import LogoFooter from '../assets/footerlogo.png'
import '../App.css'
const Footerr = () => {
  return (
    <>
    <div className="container-fluid ftrClr"> <footer className="row row-cols-1 row-cols-sm-2 row-cols-md-5 py-5 mt-5 mx-0 px-0"> <div className="col mb-3"> <a href="/" className="d-flex align-items-center mb-3 link-body-emphasis text-decoration-none" aria-label="Bootstrap"> <img src={LogoFooter} alt="" /></a> <p className="text-light">Book your trip in minute, get full
Control for much longer.
</p> </div> <div className="col mb-3"></div> <div className="col mb-3 ftr"> <h5 className='fw-bold'>Company</h5> <ul className="nav flex-column"> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">About</a></li> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light ">Contact</a></li> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Mobile</a></li> </ul> </div> <div className="col mb-3"> <h5 className='fw-bold'>Contact</h5> <ul className="nav flex-column"> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Help/FAQ</a></li> <li className="nav-item mb-2 "><a href="#" className="nav-link p-0 text-light">Press</a></li> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Affilates</a></li> </ul> </div> <div className="col mb-3"> <h5 className='fw-bold'>More</h5> <ul className="nav flex-column"> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Airlinefees</a></li> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Airline</a></li> <li className="nav-item mb-2"><a href="#" className="nav-link p-0 text-light">Low fare tips</a></li>  </ul> </div> </footer> </div>
    </>
  )
}

export default Footerr