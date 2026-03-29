const mongoose = require("mongoose")
const Schema = mongoose.Schema
const newClientschema = new Schema({
    commondetails:{type: Schema.Types.ObjectId, ref:"Common",required:true},
    id:{type:String},
    name:{type:String},
    house:{type:String},
    place:{type:String},
    post:{type:String},
    pin:{type:Number},
    phone:{type:Number},
    gender:{type:String},
    email:{type:String},
    photo:{type:String},
    aadhar:{type:String}

})

const newClientdata = mongoose.model("newClient", newClientschema)
module.exports=newClientdata