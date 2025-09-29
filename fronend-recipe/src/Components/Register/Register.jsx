import React, { useState } from 'react'
import './register.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Register = () => {
    const[reg,setReg] = useState({
        "fullName":"",
        "email":"",
        "age":"",
        "password":"",
        "conformPassword":""
    })

    const navigate = useNavigate();

    const inputHandler = (event)=>{
        setReg({...reg,[event.target.name]:event.target.value})
    }

    const readValue = (e)=>{
        e.preventDefault();

        if(reg.pass !== reg.cpass){
            alert("Password do not match")
        }else{
            alert("Password Match")
        }

        axios.post("http://localhost:5000/user/register",reg).then(
            (response)=>{
                console.log(response.data)
                if(response.data.status === "success"){
                    alert("Registration Successfull")
                    navigate("/login")
                }
                else{
                    alert("Error")
                }
            }
        ).catch((error)=>{
            alert("Error registraion")
        })

    }
  return (
    <div>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 d-flex justify-content-center align-items-center regback'>
                    <div className='registerBox mt-5'>
                        <h1>Register page</h1>
                        <div className='reginput  mt-4'>
                            <p>Full Name</p>
                            <input className='fullname' type="text" name='fullName' value={reg.name} onChange={inputHandler} />
                        </div>
                        <div className='reginput  mt-2'>
                            <p>Email</p>
                            <input className='email' name='email' value={reg.email} type="text" onChange={inputHandler} />
                        </div>
                        <div className='reginput  mt-2'>
                            <p>Age</p>
                            <input className='age' name='age' value={reg.age} type="text" onChange={inputHandler} />
                        </div>
                        <div className='reginput  mt-2'>
                            <p>Password</p>
                            <input className='pass' name='password' value={reg.password} type="password" onChange={inputHandler} />
                        </div>
                        <div className='reginput  mt-2'>
                            <p>Confrim Password</p>
                            <input className='cpass' name='conformPassword' value={reg.conformPassword} type="password" onChange={inputHandler} />
                            <div>
                                 <button type="button" className="btn btn-primary w-50 ms-0 mt-3" onClick={readValue}>Register</button>
                            </div>
                        </div>
                    </div>

                </div>
                 
            </div>

        </div>
    </div>
  )
}

export default Register