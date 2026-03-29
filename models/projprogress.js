const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ProjProgressSchema = new Schema({
    // id:{type:String,required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee"},
    description:{type:String,required:true},
    photo:[{type:String,required:true}],
    date:{type:String,required:true}
})

const ProjProgressdata = mongoose.model("ProjectProgress",ProjProgressSchema)
module.exports=ProjProgressdata

