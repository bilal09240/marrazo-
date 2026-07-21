const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    price: {
        type: Number,
       
        required: true
    },
    description: {
        type: String,
        trim: true,
        // lowercase: true,
        // unique: true,
        required: true
    },
    discount:{
        type:Number,
        default:0
    },
    discount_amount: {
        type:Number,
        default:0
    },

    category_id:{
        type:mongoose.Schema.Types.ObjectId,
         ref:"category",
        required:true
    },
    status:{
        type:Boolean,
        default:true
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

const productModel = mongoose.model("products", productSchema)
module.exports = productModel