import React from 'react'
import "./home.css"
import Navbar from '../Navbar/Navbar'
import { Link } from 'react-router-dom'
const Home = () => {
    return (
        <div>
            <Navbar />
            <div className="container-fluid">
                <div className="row">
                    <div className='col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6  leftbox'>
                        <h1 className='fw-bold  firstHead '>Cook. Share. Enjoy-</h1>
                        <h1 className='fw-bold firstHead2'>Made</h1>
                        <p className='pt-3 fw-bold text-light'>Explore thousands of recipes from around the globe — whether you're just starting out or a seasoned chef, there's always something here to bring flavor and inspiration to your kitchen.<br /> Whether you’re a beginner or a pro, we’ve got something to spice up your kitchen.</p>
                    </div>
                    <div className='col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6 rightbox'>
                        <h1 className=' fw-bold  firstHeadRight'>-Delicious Recipes</h1>
                        <h1 className='firstHeadRight2 fw-bold text-dark'>Easy!</h1>
                        <p className='fw-bold '>Welcome to our Recipe Hub — your ultimate destination for delicious dishes from around the world. Whether you’re a beginner learning the basics or a seasoned chef experimenting with new flavors, we’ve got something for everyone</p>
                    </div>

                    <div class="footer container-fluid">
                        <div className="row">
                            <div className="col-12 col-md-4">
                                <h1 className='foothead'><i className="fa-solid fa-utensils"></i>RECIPE</h1>
                                <a href='/' className='foota'>Back to top<i class="fa-solid fa-angle-up"></i></a>
                                <div className='socialMedia'>
                                    <a href=""><i className="fa-brands fa-square-instagram instagram"></i><i className="fa-brands fa-square-x-twitter twitter"></i><i className="fa-brands fa-square-facebook facebook"></i></a>
                                </div>
                            </div>
                            <div className="col-12 col-md-4">
                                <h1>Detailes</h1>
                                <p className='footerp'>“TastyBites is your ultimate cooking companion. Explore thousands of easy, healthy, and delicious recipes crafted for food lovers of all kinds. Whether you’re a beginner or a pro chef, we bring inspiration straight to your kitchen.”</p>
                            </div>
                            <div className="col-12 col-md-4">
                                <h1>Connect With Us!</h1>
                                <div className='footerMail'>
                                    <a href="www.gmail.com" className='footerLink_a'>Mail:recipe@gmail.com</a><br/>
                                    <a href="" className='footerLink_a'>LinkedIn: LinkedIn</a><br/>
                                    <a href="" className='footerLink_a'>Ph: +1 0000000000</a>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    )
}

export default Home