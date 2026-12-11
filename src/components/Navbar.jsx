import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Navbar() {
  return (
    <>
     <div className="fluid-container">
        <div className="row d-flex align-items-center">
            <div className="col">
                 <nav className='navbar navbar-expand bg-secondary '>
                    <p className='ms-2 py-1'>
                        <Link to={"/"} className='text-decoration-none'>
                        <i className='fa fa-mobile text-warning'></i>
                        <span className='ms-1 fw-bold text-light'>Contact</span>
                        <span className='ms-2 fw-bold text-warning'>Mananger</span>
                        </Link>
                    </p>
                 </nav>
            </div>
        </div>
     </div>
     <Outlet/>
    </>
  )
}

export default Navbar