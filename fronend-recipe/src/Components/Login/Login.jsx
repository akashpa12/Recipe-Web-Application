import React, { useState } from 'react'
import './login.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const[login,setLogin]=useState([
    {
      "email":"",
      "password":""
    }
  ])
  const navigate = useNavigate()

  const inputHandler =(event)=>{
    setLogin({...login,[event.target.name]:event.target.value})
  }

  const readValue=(e)=>{
    e.preventDefault();

    axios.post("http://localhost:5000/user/login",login).then(
      (response)=>{
        if(response.data.status === "Success"){
          localStorage.setItem("token",response.data.token)
          localStorage.setItem("email",response.data.email)
          navigate("/addRecipe")
          alert("Login Successfull")
          
          
        }else{
          alert("Invalid email or User")
        }
      }
    ).catch((error)=>{
      alert("Error while login")
    })
  }
  return (
    <div>
      <div className='container-fuid '>
        <div className='row'>
          <div className='col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 d-flex justify-content-center align-items-center logback'>
            <div className='loginbox'>
              <h1>Login Page</h1>
              <div className='mb-3 mt-4  input1'>
                <p className='fw-bold'>email</p>
                <input type="text" placeholder='Email' autoComplete='off' name='email' value={login.email} onChange={inputHandler} />
              </div>
              <div className='mb-3 input2'>
                <p className='fw-bold'>Passwod</p>
                <input className='' type="password" placeholder='password' autoComplete='off' name='password' value={login.password} onChange={inputHandler} />
              </div>
              <div>
                <button type="button" className="btn btn-primary" onClick={readValue}>Login</button><Link to="/register" className='ms-4 text-secondary text-decoration-none'>don't have an account ? create</Link>
              </div>


            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Login