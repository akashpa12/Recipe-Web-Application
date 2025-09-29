import React from 'react'
import './about.css'
import Navbar from '../Navbar/Navbar'
import vid from '../../Video/vid.mp4'
import img7 from '../../Images/bgImg7.jpg'
const About = () => {
    return (
        <div>
            <Navbar />
            <div className='container-fluid'>
                <div className='row aboutrow'>
                    <div className='col-12 col-md-6 Labout'>
                        <div className='leftVideo'>
                            <video className="video-container" autoPlay muted loop>
                                <source src={vid} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                        <h2 className='text-light mt-5 aboutHead'>About Recipe</h2>
                        <p className='text-light ms-3'>Welcome to <b>About Recipe</b>! 🍴 Cooking is more than preparing food—
                            it’s about <i>creativity, love, and sharing happiness</i>.
                            We bring you easy, healthy, and delicious recipes that fit every lifestyle.
                            Whether you’re a beginner or a pro, TastyBites is your perfect kitchen companion. </p>

                    </div>
                    <div className='col-12 col-md-6 Rabout'>
                        <div className='rightContend'>
                            <h1 className='text-light'>Why Choose Us?</h1>
                            <ul className='text-light aboutRlist'>
                                <li>🍲 1000+ easy and tasty recipes</li>
                                <li>📖 Step-by-step cooking instructions</li>
                                <li>🥗 Healthy, vegan & diet-friendly options</li>
                                <li>💾 Save your favorites & share with friends</li>
                                <li>👩‍🍳 Community-driven recipe sharing</li>
                            </ul>
                        </div>
                        <div className='aboutRimg'>
                            <img src={img7} alt="error image" />
                        </div>
                        <p className='text-light mt-5'>Our recipe app is designed to make cooking simple, fun, and accessible for everyone. Whether you’re a beginner learning your first dish or a seasoned chef looking for fresh inspiration, we’ve got you covered. With step-by-step instructions, high-quality images, and easy-to-follow videos, you can explore a wide variety of cuisines right at your fingertips. From quick everyday meals to festive specialties, our collection brings together traditional flavors and modern twists. Save your favorite recipes, customize your meal plans, and share your cooking journey with friends and family — all in one place. Cooking has never been this easy, engaging, and enjoyable!</p>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default About