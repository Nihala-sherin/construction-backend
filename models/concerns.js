const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ConcernSchema = new Schema({
    contractorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",require:true},

    concern:{type:String,required:true},
    reply:{type:String},
    date:{type:String,required:true}
})

const Concerndata = mongoose.model("Concern",ConcernSchema)
module.exports=Concerndata