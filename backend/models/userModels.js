const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        trim: true,
        required: true
    },
    last_name: {
        type: String,
        trim: true,
        // required: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        unique: true,
        required: true
    },
    phone_no:{
        type:String,
        trim:true,
        required:true
    },
    dob: {
        type: Date,
        // required: true
    },
    address: {
        type: String,
        trim: true,
        // required:true
    },
   
    password:{
        type:String,
        trim:true,
        required:true
    },
    status:{
        type:Boolean,
        default:true
    },
    role:{
        type:String,
        default:"user"
    },
    image:{
        type:String,
        // required:true
    },
    // addres:{
    //     type:String,
    //     required:true
    // }
}, { timestamps: true })

const userModel = mongoose.model("users", userSchema)
module.exports = userModel