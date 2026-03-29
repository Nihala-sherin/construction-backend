const mongoose = require("mongoose")
const Schema = mongoose.Schema
const SuggestionSchema = new Schema({
    // id:{type:String,required:true},
    clientid:{type:Schema.Types.ObjectId,ref:"newClient"},
    engineerid:{type:Schema.Types.ObjectId,ref:"Employee"},
    projectid:{type:Schema.Types.ObjectId,ref:"Project"},
    suggestion:{type:String,require:true},
    reply:{type:String},
    date:{type:String,require:true}
})

const Suggestiondata = mongoose.model("Suggestion",SuggestionSchema)
module.exports=Suggestiondata