const orderModel=require("../models/orderModel")
const userModel=require("../models/userModels")
const cartModel = require("../models/cartModel");

//  place order

module.exports.placeOrder = async (req, res) => {
    try {
  const user_id = req.user.id;
  const cartItems = await cartModel.find({user_id,status: true}).populate("product_id");
        if (cartItems.length === 0) {
            return res.json({ 
                success: false,
                message: "Cart is Empty"
            });
        }
        let items = [];
        let totalAmount = 0;
        for (let i = 0; i < cartItems.length; i++) {
            items.push({
                product_id: cartItems[i].product_id._id,
                quantity: cartItems[i].quantity,
                price: cartItems[i].product_id.discount_amount

            });

            totalAmount +=
                cartItems[i].product_id.discount_amount *
                cartItems[i].quantity;

        }
        const order = await orderModel.create({user_id,items, totalAmount,
            shipping_address: {
                fullName: req.body.fullName,
                phone: req.body.phone,
                addressLine: req.body.addressLine,
                city: req.body.city,
                state: req.body.state,
                pincode: req.body.pincode
            },
            paymentMethod: "COD"
        });

        await cartModel.deleteMany({user_id});
        return res.json({
            success: true,
            message: "Order Placed Successfully",
            data: order
        });
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        });
    }
};



// my order
module.exports.myOrders = async (req, res) => {

    try {

        const user_id = req.user.id;

        const orders = await orderModel.find({
            user_id
        })
        .populate("items.product_id")
        .sort({ createdAt: -1 });

        return res.json({

            success: true,

            data: orders

        });

    } catch (error) {

        return res.json({

            success: false,

            message: error.message

        });
    }
};
// admin get all orders
module.exports.getAllOrders = async (req, res) => {

    try {

        const orders = await orderModel.find({})
            .populate("user_id", "first_name last_name email phone_no image")
            .populate("items.product_id", "name image discount_amount")
            .sort({ createdAt: -1 });

        return res.json({

            success: true,

            message: "Orders fetched successfully",

            data: orders

        });

    } catch (error) {

        return res.json({

            success: false,

            message: error.message

        });

    }

};

// admin update status
module.exports.updateOrderStatus = async (req, res) => {

    try {

        const { order_id, order_status } = req.body;

        const order = await orderModel.findById(order_id);

        if (!order) {

            return res.json({

                success: false,

                message: "Order not found"

            });

        }

        order.order_status = order_status;

        await order.save();

        return res.json({

            success: true,

            message: "Order status updated successfully",

            data: order

        });

    } catch (error) {

        return res.json({

            success: false,

            message: error.message

        });

    }

};

// search admin order
module.exports.searchOrders = async (req, res) => {

    try {

        const { name, status } = req.body;

        let query = {};

        if (status && status !== "") {

            query.order_status = status;

        }

        if (name && name.trim() !== "") {

            const users = await userModel.find({

                $or: [

                    {

                        first_name: {

                            $regex: name,

                            $options: "i"

                        }

                    },

                    {

                        last_name: {

                            $regex: name,

                            $options: "i"

                        }

                    }

                ]

            });

            const ids = users.map((item) => item._id);

            query.user_id = {

                $in: ids

            };

        }

        const orders = await orderModel.find(query)

            .populate("user_id", "first_name last_name email phone_no image")

            .populate("items.product_id", "name image price")

            .sort({ createdAt: -1 });

        return res.json({

            success: true,

            data: orders

        });

    } catch (error) {

        return res.json({

            success: false,

            message: error.message

        });

    }

};

// module.exports = { getAllOrders, updateOrderStatus, searchOrders };