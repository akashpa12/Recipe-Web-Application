import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const EditRecipe = () => {
     const [addRecipe, setAddrecipe] = useState(
    {
      "title": "",
      "ingredients": "",
      "instructions": "",
      "time": "",
      "file": null


    }
  )
  const navigate = useNavigate();
  const {id} = useParams();
  const inputHandler = (event) => {
    setAddrecipe({ ...addRecipe, [event.target.name]: event.target.value })
  }
  
  const fileHandler = (event) => {
    if (event.target.files && event.target.files.length > 0) {
      setAddrecipe({ ...addRecipe, file: event.target.files[0] })
    };
  }

  useEffect(()=>{
    axios.get(`http://localhost:5000/recipe/${id}`).then((response)=>{
      setAddrecipe({
        title:response.data.title,
        ingredients:response.data.ingredients,
        instructions:response.data.instructions,
        time:response.data.time,
        file:null
      })
    }).catch((error)=>{
      console.log(error.message)
    })
  },[id])

  const readValue = (e) => {
    e.preventDefault();

    const formData = new FormData()
    formData.append("title",addRecipe.title)
    formData.append("ingredients",addRecipe.ingredients)
    formData.append("instructions",addRecipe.instructions)
    formData.append("time",addRecipe.time)

    if(addRecipe.file){
      formData.append("file",addRecipe.file)
    }

    axios.put(`http://localhost:5000/recipe/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" }

    }).then(
      (response) => {
        navigate("/viewRecipe")
        alert("Recipe update sucessfull")
        console.log(response.data)
      }
    ).catch((error) => {
      alert("fail to update recipe!")
      console.error(error)
    })


  }
  return (
    <div>
         <div className='container-fluid'>
                <div className='row'>
                  <div className='col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 d-flex justify-content-center align-items-center addRecipe'>
        
                    <div className='addrecipebox'>
        
                      <h1>Edit RECIPE</h1>
        
                      <div className='recipebox'>
                        <p>Title</p>
                        <input type="text" id='title' name='title' value={addRecipe.title} onChange={inputHandler} />
                        <p>Ingredients</p>
                        <input type="text" id='ingredients' name='ingredients' value={addRecipe.ingredients} onChange={inputHandler} />
                        <p>Instructions</p>
                        <input type="text" id='instructions' name='instructions' value={addRecipe.instructions} onChange={inputHandler} />
                        <p>Time</p>
                        <input type="text" id='time' name='time' value={addRecipe.time} onChange={inputHandler} />
                        <p>Image</p>
                        <input type="file" id='file' name='file' accept='image/*' onChange={fileHandler} />
                      </div>
                      <button type="button" className="btn btn-primary mt-3 my-" onClick={readValue}>Edit Recipe</button>
        
                      <Link to="/viewRecipe" type='submit' className='btn btn-primary mt-3 ms-5'><i className="fa-solid fa-arrow-right"></i></Link>
        
                    </div>
        
                  </div>
        
                </div>
        
              </div>
    </div>
  )
}

export default EditRecipe