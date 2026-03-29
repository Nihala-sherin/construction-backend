const mongoose = require("mongoose")
const Schema = mongoose.Schema
const Adminschema = new Schema({
    commondetails:{type: Schema.Types.ObjectId, ref:"Common",required:true},
})

const Admins = mongoose.model("Admin",Adminschema)
module.exports=Admins