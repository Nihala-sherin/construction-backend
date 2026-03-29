const mongoose = require("mongoose")
const Schema = mongoose.Schema
const WrkrAttendanceSchema = new Schema({
   
    projectid:{type:Schema.Types.ObjectId,ref:"Project",required:true},
    workerid:{type:Schema.Types.ObjectId,ref:"Workers",required:true},
    supervisorid:{type:Schema.Types.ObjectId,ref:"Employee",required:true},
    attendance:{type:String,required:true},
    date:{type:Date,required:true}
})

const WrkrAttendancedata = mongoose.model("WorkersAttendance",WrkrAttendanceSchema)
module.exports=WrkrAttendancedata