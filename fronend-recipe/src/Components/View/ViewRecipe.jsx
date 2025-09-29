import React, { useEffect, useState } from 'react'
import './view.css'
import axios from 'axios'
import { Link } from 'react-router-dom'


const ViewRecipe = () => {
    const [viewRecipe, setViewRecipe] = useState([])
    const fetchData = () => {
        axios.get("http://localhost:5000/recipe").then(
            (response) => {
                setViewRecipe(response.data)
            }
        ).catch((error) => {
            alert("Error")
        })
    }
    useEffect(() => { fetchData() }, [])

    const deleteRecipe = async(id)=>{
        await axios.delete(`http://localhost:5000/recipe/${id}`).then(
            (response)=>{
                setViewRecipe((prevRecipe)=> prevRecipe.filter((viewRecipe)=>viewRecipe._id !== id))
                alert("User Deleted Successfull!")
            }
        ).catch((error)=>{
            console.log(error.message)
        })
    }
    return (
        <div>
            <div className='container-fluid-1'>
               
                    <Link to="/addRecipe" className="btn btn-primary"><i class="fa-solid fa-arrow-left"></i></Link>
                    <div className='row background'>

                        <h1 className=''>All Recipes ....</h1>
                        {viewRecipe.map(
                            (value, index) => {

                                return <div className='col-sm-12 col-md-6 col-lg-4 col-xl-4 col-xxl-4 card-contend' >

                                    <div className="card" >
                                        <img src={`http://localhost:5000/images/${value.coverImage}`} className="card-img-top" alt="..." />
                                        <div className="card-body">
                                            <h5 className="card-title">{value.title}</h5>
                                            <p>Time : {value.time}</p>
                                            <p className="card-text">Ingredients : {value.ingredients}</p>
                                            <p>Instructions : {value.instructions}</p>
                                            <Link to={`/editRecipe/${value._id}`}><i className="fa-solid fa-pen-to-square "></i></Link>
                                            <button onClick={()=>deleteRecipe(value._id)} className="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
                                        </div>
                                    </div>


                                </div>
                            }
                        )}
                    </div>

                </div>
            </div>

        
    )
}

export default ViewRecipe