import React, { useState } from 'react'
import './addblog.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'

const AddBlog = () => {
    const[addBlog,setAddBlog]=useState({
        "title":"",
        "content":""
    })
    const navigate = useNavigate()
    const inputHandler =(event)=>{
        setAddBlog({ ...addBlog,[event.target.name]:event.target.value})
    }

    const readValue = (e) =>{
        e.preventDefault();
        axios.post("http://localhost:5000/blog",addBlog).then(
            (response)=>{
                alert("Blog added Successfull!")
                setAddBlog({
                title: "",
                content: ""
                })
                navigate("/blog")
        }).catch((error)=>{
            alert("Blog added failed!")
            console.log(error)
        })
    }

  return (
    <div>
        <Navbar/>
        <div className='container-fluid addblogBackimg'>
            <div className='row'>
                <div className='col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 col-xxl-4 d-flex justify-content-center align-items-center maindiv_add_blog'>
                        <div className='addblog '>
                            <h1> BLOG</h1>
                            <div className='blogText'>
                                <h2 className='text-light'>Title</h2>
                                <input type="text" name='title' value={addBlog.title} onChange={inputHandler} />
                            </div>
                            <div className='blogTextArea'>
                                <h2 className='text-light'>Add The Content</h2>
                                <textarea name="content" value={addBlog.content} id="content" onChange={inputHandler}/>
                            </div>
                            <div className='blogButton'>
                                <button className='button' type='submit' onClick={readValue}>Submit</button>
                            </div>

                        </div>
                </div>
            </div>

        </div>

    </div>
  )
}

export default AddBlog