const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ProjectDocsSchema = new Schema({
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    clientid:{type:Schema.Types.ObjectId,ref:"newClient",required:true},
    document:{type:String,required:true},
    description:{type:String,required:true}
})

const Projectdocsdata = mongoose.model("Projectdocs",ProjectDocsSchema)
module.exports=Projectdocsdata
