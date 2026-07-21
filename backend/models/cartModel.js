const mongoose=require("mongoose")

const cartSchema= new mongoose.Schema({
    product_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products",
        required:true
    },
    
        user_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"users",required:true
},  quantity: {
        type: Number,
        default: 1
    },
status:{
    type:Boolean,
    default:true
}
},{timestamps:true})

const cartModel= mongoose.model("cart",cartSchema)
module.exports=cartModel