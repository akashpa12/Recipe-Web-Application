import React, { useState } from 'react'
import './feedback.css'
import Navbar from '../Navbar/Navbar'
import axios from 'axios'
const Feedback = () => {
    const [feedback, setFeedback] = useState({
        "email": "",
        "message": ""
    })
    const inputHandler = (event) => {
        setFeedback({ ...feedback, [event.target.name]: event.target.value })
    }

    const readValue = (e) => {
        e.preventDefault();
        axios.post("http://localhost:5000/feedback", feedback).then(
            (response) => {
                alert("feedback add Successfull!")
                setFeedback({
                    email: "",
                    message: ""
                })
            }
        ).catch((error) => {
            alert("feedback add failed!")
        })
    }
    return (
        <div>
            <Navbar />
            <div className='container-fluid feedbackContainer'>
                <div className='row'>
                    <div className='col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 col-xxl-4 d-flex justify-content-center align-items-center feedbackBlog '>
                        <div className='feedback'>
                            <h1>feedBack</h1>
                            <div className='feedbackMail'>
                                <h4 className='text-light'>Email</h4>
                                <input type="text" name='email' placeholder='Email' value={feedback.email} onChange={inputHandler} />
                            </div>
                            <div className='feedbacktext'>                           
                                 <h4 className='text-light'>Add Commends</h4>
                                <textarea name="message" id="message" placeholder='Comments...' value={feedback.message} onChange={inputHandler} />
                            </div>
                            <div className='feebbackbtn'>
                                <button className='btnfeedback' type='submit' onClick={readValue}>Submit</button>
                            </div>


                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Feedback