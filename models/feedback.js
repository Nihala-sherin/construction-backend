const mongoose = require("mongoose")
const Schema = mongoose.Schema
const FeedbackSchema = new Schema({
    id:{type:String,required:true},
    clientid:{type:Schema.Types.ObjectId,ref:"Client",required:true},
    feedback:{type:String,required:true},
    date:{type:Number,required:true}
})

const Feedbackdata = mongoose.model("Feedback",FeedbackSchema)
module.exports=Feedbackdata