const recipe = require("../models/recipeSchema")
const multer  = require('multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.originalname
    cb(null, filename)
  }
})

const upload = multer({ storage: storage })



const getRecipes = async (req, res) => {
    try {
        const Recipe = await recipe.find()
        return res.status(200).json(Recipe)

    } catch (error) {
        return res.status(500).json({ message: "Recipe access failed!" })
    }
}

const getRecipe = async (req, res) => {
    try {
        const recipeId = await recipe.findById(req.params.id)
        return res.status(200).json(recipeId)
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "id not found!" })
    }
}

const addRecipe = async (req, res) => {
    try {
        const {title, ingredients, instructions,time} = req.body

        // Validate required fields
        if (!title || !ingredients || !instructions || !time || !req.file) {
            return res.status(400).json({ message: "All fields are required" })
        }
        const newadd = {
            title,
            ingredients,
            instructions,
            time,
            coverImage:req.file.filename
        }
        // Save to MongoDB
        const newRecipe = await recipe.create(newadd)

        // Send response
        return res.status(200).json(newRecipe)

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server Error", error })
    }

}

const updateRecipe = async (req, res) => {
    try {
        const {id} = req.params;

        // if(!id){
        //     return res.status(400).json({message: "Invalid or missing recipe ID"})
        // }

        let editRecipe = await recipe.findById(id)
        if (!editRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        const updateData = { ...req.body};
        if(req.file){
            updateData.coverImage = req.file.filename;
        }
         const updatedRecipe = await recipe.findByIdAndUpdate(id,updateData,{ new: true })
            return res.status(200).json(updatedRecipe)

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Update not allow" })
    }
}


const deleteRecipe =async (req, res) => {
    try{
        const deletedRecipe = await recipe.findByIdAndDelete(req.params.id)
        
        if(!deletedRecipe){
            return res.status(404).json({message:"Not Recipe Found"});
        }
        res.status(200).json({status:"ok",message:"Recipe deleted Successfullly!"})
    }catch(error){
        return res.status(500).json({message:"Delete error"})
    }
}







module.exports = { getRecipes, getRecipe, addRecipe, updateRecipe, deleteRecipe,upload }