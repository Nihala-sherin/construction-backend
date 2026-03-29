const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ContractorDocsSchema = new Schema({
    id:{type:String,required:true},
    contractorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    document:{type:String,required:true},
    description:{type:String,required:true}
})

const Contractordocsdata = mongoose.model("Contractordocs",ContractorDocsSchema)
module.exports=Contractordocsdata