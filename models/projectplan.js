const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ProjectPlanSchema = new Schema({
    id:{type:String,required:true},
    engineerid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    plandoc:{type:String,required:true},
    estimatedoc:{type:String,required:true},
    description:{type:String,required:true},
    status:{type:String,required:true}
})

const ProjectPlandata = mongoose.model("Projectplan",ProjectPlanSchema)
module.exports=ProjectPlandata