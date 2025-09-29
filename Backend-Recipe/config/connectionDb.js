const mongoose = require ("mongoose")

const connectDb = async()=>{
    await mongoose.connect("mongodb+srv://projectakash28:akash123@cluster0.13qv9.mongodb.net/RecipeWebApp?retryWrites=true&w=majority&appName=Cluster0").then(()=>console.log("Database connected"))
}



module.exports = connectDb