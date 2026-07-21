const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema({
   name: {
        type: String,
        trim: true,
        required: true
    },
    description : {
        type: String,
        trim: true,
        required: true
    }, status:{
        type:Boolean,
        default:true
    },
    
    image:{
        type:String,
        // required:true
    }
}, { timestamps: true })

const categoryModel = mongoose.model("category", categorySchema)
module.exports = categoryModel