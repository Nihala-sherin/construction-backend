const mongoose = require("mongoose")
const Schema = mongoose.Schema
const EmployeesSchema = new Schema({
    commondetails:{type:Schema.Types.ObjectId,ref:"Common",required:true},
    id:{type:String},
    role:{type:String},
    name:{type:String},
    email:{type:String},
    phone:{type:Number},
    gender:{type:String},
    age:{type:Number},
    place:{type:String},
    post:{type:String},
    pin:{type:Number},
    photo:{type:String},
    qualification:{type:String},
    certificate:{type:String},
    experience:{type:String}
    
})
const Employeesdata=mongoose.model("Employee",EmployeesSchema)
module.exports=Employeesdata