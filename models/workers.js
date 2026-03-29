const mongoose = require("mongoose")
const Schema = mongoose.Schema
const WorkerSchema = new Schema(
    {
        id:{type:String,required:true},
        name:{type:String,required:true},
        house:{type:String,required:true},
        place:{type:String,required:true},
        post:{type:String,required:true},
        pin:{type:Number,required:true},
        gender:{type:String},
        age:{type:Number,required:true},
        email:{type:String,required:true},
        Phone:{type:Number},
        photo:{type:String},
        worktype:{type:String,required:true},
        aadhaar:{type:String}
    }
)

const Workerdata = mongoose.model("Workers",WorkerSchema)
module.exports = Workerdata