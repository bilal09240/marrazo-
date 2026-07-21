const mongoose=require("mongoose")
const contactSchema=new mongoose.Schema({
     name:{
        type:String,
        trim:true
     },
     email:{
        type:String,
        trim:true,
                unique: true,

     },
     title:{
        type:String,
        trim:true
     },
     comment:{
        type:String,
        trim:true
     },
     status:{
      type:Boolean,
      default:true
     }
},{ timestamps: true })
const contactModel= mongoose.model("contact",contactSchema)
module.exports = contactModel

