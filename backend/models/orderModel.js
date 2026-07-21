const mongoose = require("mongoose")
const orderSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        requirerequired: true
    },
    items: [{
        product_id: { type: mongoose.Schema.Types.ObjectId,
            ref:"products",  required: true
         },
        quantity: { type: Number, required: true, default: 1 },
        price: { type: Number, required: true, }

    }],
    totalAmount: {
        type: Number,
        required: true
    },
    shipping_address: {
        fullName: { type: String, required: true },
        phone: { type: Number, required: true },
        addressLine: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true }


    },  paymentMethod: {

            type: String,

            enum: ["COD"],

            default: "COD"

        },
    order_status: { type: String, enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Processing' }
}, { timestamps: true })

const orderModel = mongoose.model("order", orderSchema)
module.exports = orderModel