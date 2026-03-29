const mongoose = require("mongoose")
const Schema = mongoose.Schema
const NotifiedProjsSchema = new Schema({
    id:{type:String,required:true},
    contractorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    planid:{type:Schema.Types.ObjectId,ref:"Projectplan",required:true}
})

const NotifiedProjsdata = mongoose.model("NotifiedProjs",NotifiedProjsSchema)
module.exports=NotifiedProjsdata