import React, { useEffect, useState } from 'react'
import './blog.css'
import axios from 'axios'
import Navbar from '../Navbar/Navbar'
import { Link } from 'react-router-dom'

const Blog = () => {
    const [viewBlog, setViewBlog] = useState([])
    const fetchData = () => {
        axios.get("http://localhost:5000/blog").then(
            (response) => {
                setViewBlog(response.data)
            }
        ).catch((error) => {
            alert("Data Fetching Error")
        })

    }

    useEffect(() => { fetchData() }, [])
    return (
        <div>
            <Navbar />
            <div className='container-fluid blogcontainer'>

                <div className='row blogviewrow'>
                    <div>
                        <h1 className='text-white blogHead'>Blogs <Link to="/addblog" type='submit' className='butview'>Add Blog</Link></h1>
                    
                    </div>
                    

                    {viewBlog.map(
                        (value, index) => {
                            return <div className='col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 col-xxl-3 '>
                                <div className='blog'>
                                    <h2 className='ms-3 pt-3'>{value.title}</h2>
                                    <p className='ms-2'>{value.content}</p>


                                </div>

                            </div>
                        })}
                </div>

            </div>
        </div>
    )
}

export default Blog