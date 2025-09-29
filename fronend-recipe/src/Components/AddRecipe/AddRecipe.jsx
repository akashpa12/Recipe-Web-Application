import React, { useState } from 'react'
import './addrecipe.css'
import axios from 'axios'
import { Link } from 'react-router-dom'
const AddRecipe = () => {
  const [addRecipe, setAddrecipe] = useState([
    {
      "title": "",
      "ingredients": "",
      "instructions": "",
      "time": "",
      "file": null


    }
  ])
  const inputHandler = (event) => {
    setAddrecipe({ ...addRecipe, [event.target.name]: event.target.value })
  }
  const fileHandler = (event) => {
    if (event.target.files && event.target.files.length > 0) {
      setAddrecipe({ ...addRecipe, file: event.target.files[0] })
    };
  }
  const readValue = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5000/recipe", addRecipe, {
      headers: { "Content-Type": "multipart/form-data" }

    }).then(
      (response) => {
        alert("Recipe added sucessfull")
        console.log(response.data)
      }
    ).catch((error) => {
      alert("fail to add recipe!")
      console.error(error)
    })


  }
  return (
    <div>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 d-flex justify-content-center align-items-center addRecipe'>

            <div className='addrecipebox'>

              <h1>ADD RECIPE</h1>

              <div className='recipebox'>
                <p>Title</p>
                <input type="text" name='title' value={addRecipe.title} onChange={inputHandler} />
                <p>Ingredients</p>
                <input type="text" name='ingredients' value={addRecipe.ingredients} onChange={inputHandler} />
                <p>Instructions</p>
                <input type="text" name='instructions' value={addRecipe.instructions} onChange={inputHandler} />
                <p>Time</p>
                <input type="text" name='time' value={addRecipe.time} onChange={inputHandler} />
                <p>Image</p>
                <input type="file" name='file' accept='image/*' onChange={fileHandler} />
              </div>
              <button type="button" className="btn btn-primary mt-3 addbtn" onClick={readValue}>Add Recipe</button>

              <Link to="/viewRecipe" type='submit' className='btn btn-primary mt-4 '><i class="fa-solid fa-arrow-right"></i></Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AddRecipe