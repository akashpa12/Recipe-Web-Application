const mongoose = require("mongoose")

const recipeShema = mongoose.Schema({
    "title":{type:String, required:true},
    "ingredients":{type:String, required:true},
    "instructions":{type:String, required:true},
    "time":{type:String, required:true},
    "coverImage":{type:String, required:true}
    
})

const recipe = mongoose.model("recipes",recipeShema)

module.exports = recipe