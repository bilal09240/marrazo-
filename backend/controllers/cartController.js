const cartModel=require("../models/cartModel")
const  statusCode = require("http-status");



// add cart
module.exports.addCart = async (req, res) => {
    try {

        const { product_id } = req.body;

        const user_id = req.user.id;   // Auth middleware से आएगा

        const check = await cartModel.findOne({
            user_id,
            product_id
        });

        if (check) {
            return res.json({
                statusCode: statusCode.BAD_REQUEST,
                success: false,
                message: "Product already added in cart"
            });
        }

        const add = await cartModel.create({
            user_id,
            product_id
        });

        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "Add to cart successfully",
            data: add
        });

    } catch (error) {

        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        });

    }
}

// get cart
module.exports.getCart = async (req, res) => {
    try {

        const user_id = req.user.id;

        const cart = await cartModel.find({
            user_id,
            status: true
        }).populate("product_id");

        return res.json({
            statusCode: statusCode.OK,
            success: true,
            data: cart
        });

    } catch (error) {

        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        });

    }
};

// delete
// delete cart
module.exports.deleteCart = async (req, res) => {
    try {

        const { id } = req.params;
        const user_id = req.user.id;

        const check = await cartModel.findOne({
            _id: id,
            user_id
        });

        if (!check) {
            return res.json({
                statusCode: statusCode.NOT_FOUND,
                success: false,
                message: "Cart item not found"
            });
        }

        await cartModel.findByIdAndDelete(id);

        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "Cart item deleted successfully"
        });

    } catch (error) {

        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        });

    }
};