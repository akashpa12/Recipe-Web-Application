const mongoose = require("mongoose")
const schema = mongoose.Schema(
    {
        "fullName":{type:String,required:true},
        "email":{type:String,required:true},
        "age":{type:String,required:true},
        "password":{type:String,required:true},
        "conformPassword":{type:String,required:true},
        
    }
)
let usermodel = mongoose.model("userreg",schema)
module.exports = usermodel