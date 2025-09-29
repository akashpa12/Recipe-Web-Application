const myblog = require ("../models/blog")

const addBlog = async(req,res)=>{
    try{
        const {title,content} = req.body

        if(!title || !content){
            return res.status(404).json({message:"All the fields are required"})
        }
        const newBlog = new myblog({title,content})
        await newBlog.save()
        return res.status(200).json({message:"Blog add Sccessfull!"})

    }catch(error){
        return res.status(500).json({message:"Blog add fail!"})
    }
}

const viewBlog = async(req,res)=>{
    try{
        const Blog = await myblog.find()
        return res.status(200).json(Blog)

    }catch(error){
        return res.status(500).json({message:"Blog feching is failed!"})
    }
}

module.exports = {addBlog,viewBlog}