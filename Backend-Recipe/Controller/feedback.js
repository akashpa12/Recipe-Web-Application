const myFeedback = require("../models/feedback")

const theFeedback = async(req,res)=>{
    try{
        const feedbackData = await myFeedback.create(req.body)
        return res.status(200).json({message:"Feedback add Successfull!",data:feedbackData})

    }catch(error){
        return res.status(500).json({message:"Feedback add faile"})
        
    }
}

module.exports = {theFeedback}