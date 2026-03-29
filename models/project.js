const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ProjectSchema = new Schema({
    id:{type:String,required:true},
    clientid:{type:Schema.Types.ObjectId,ref:"newClient",required:true},
    engineerid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee"},
    contractorid:{type:Schema.Types.ObjectId,ref:"Employee"},
    date:{type:Date},
    name:{type:String,required:true},
    location:{type:String,required:true},
    description:{type:String,required:true},
    projectdocuments:{type:[String]},
    duration:{type:String,required:true},
    plandescription:{type:String},
    plan:{type:String},
    estimation:{type:String},
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    bill:{type:String},
    additionfile:{type:String},
    billdescription:{type:String},
    workers: [{ type: Schema.Types.ObjectId, ref: "Workers" }],
    position:{type:String}
})

const Projectdata = mongoose.model("Project",ProjectSchema)
module.exports=Projectdata