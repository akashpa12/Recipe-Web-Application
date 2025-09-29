import React from 'react'
import './navbar.css'
import Login from '../Login/Login'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-dark  fixed-top  ">
                <div className="container-fluid ">
                    <a className="navbar-brand ms-5 text-light" href="/"><i class="fa-solid fa-utensils"></i>RECIPE</a>
                    <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon bg-light"></span>
                    </button>
                    <div className="collapse navbar-collapse bg-dark " id="navbarNavAltMarkup">
                        <div className="navbar-nav ">
                            <Link to="/" className="nav-link active me-4 text-light" aria-current="page">Home</Link>
                            <Link to='/about' className="nav-link me-4 text-light" >Abouts</Link>
                            <Link to='/blog' className="nav-link me-4 text-light" >Blog</Link>
                            <Link to="/feedback" className="nav-link me-4 text-light">Feedback</Link>
                            
                        </div>
                        <Link to="/login" type="button" className="btn btn-primary ">Login here</Link>
                    </div>
                </div>
            </nav>
        </div>
    ) 
    
}


export default Navbar