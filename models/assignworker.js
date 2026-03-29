const mongoose = require("mongoose")
const Schema = mongoose.Schema
const AssignWorkerSchema = new Schema({
    id:{type:String,required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    workerid:{type:Schema.Types.ObjectId,ref:"Worker",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    date:{type:Number,required:true}
})

const AssignWorkerdata = mongoose.model("AssignWorker",AssignWorkerSchema)
module.exports=AssignWorkerdata