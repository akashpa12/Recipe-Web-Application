const mongoose = require('mongoose')

const feedbackSchema = mongoose.Schema({
    "email":{type:String,required:true},
    "message":{type:String,required:true}
})

const feedback = mongoose.model("feedback",feedbackSchema)
module.exports = feedback