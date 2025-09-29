const express = require("express")
const router = express.Router()
const recipeController = require("../Controller/recipeController")
const multer = require("multer")
const path = require("path");


// Multer storage configuration
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, "../public/images")); // ensure folder exists
//   },
//   filename: function (req, file, cb) {
//     const filename = Date.now() + "-" + file.originalname;
//     cb(null, filename);
//   }
// });

// Create multer upload instance
// const upload = multer({ storage: storage });

router.get("/",recipeController.getRecipes) //get all recipes
router.get("/:id",recipeController.getRecipe) //get  recipes by id
router.post("/",recipeController.upload.single('file'),recipeController.addRecipe) //add recipes
router.put("/:id",recipeController.upload.single('file'),recipeController.updateRecipe) //update recipes
router.delete("/:id",recipeController.deleteRecipe) //delete recipes






module.exports = router