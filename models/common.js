const mongoose = require("mongoose")
const Schema = mongoose.Schema
const CommonSchema = new Schema(
    {
        username:{type: String,required:true},
        password:{type:String,required:true},
        role:{type:String,required:true,default:'client'},
    }

)
const Commondata = mongoose.model("Common",CommonSchema)
module.exports=Commondata