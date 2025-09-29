const express = require("express")
const dotenv = require("dotenv").config()
const recipe = require("./Routes/recipe")
const usermodel = require("./Routes/user")
const blog = require("./Routes/blogs")
const feed = require("./Routes/feedback")
const connectDb = require("./config/connectionDb")
const cors = require('cors')
const path = require("path")

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000
connectDb()
app.use(express.json())

app.use("/recipe",recipe)
app.use("/user",usermodel)
app.use('/images', express.static(path.join(__dirname, 'public/images')))
app.use("/blog",blog)
app.use("/feedback",feed)

app.listen(PORT,(err)=>{
    console.log(`Server is Running on ${PORT}`)
})