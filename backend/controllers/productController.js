const productModel = require("../models/productModel")
const categoryModel = require("../models/categoryModel")
const statusCode = require("http-status");


// add product
module.exports.addProduct = async (req, res) => {
    try {

        const image = req?.file?.filename || ""
        const add = await productModel.create({

            name: req.body.name,
            description: req.body.description,
            image: image,
            price: req.body.price,
            discount: req.body.discount,
            discount_amount:
                req.body.price - req.body.discount
              ,
            category_id: req.body.category_id,
        })
        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "product added successfully!!",
            data: add
        })
    }
    catch (error) {
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        })
    }
}

// update product
module.exports.updateProduct = async (req, res) => {

    try {

        const image = req?.file?.filename

        const updateData = {

            name: req.body.name,

            description: req.body.description,

            price: req.body.price,

            discount: req.body.discount,

            discount_amount:
                req.body.price - req.body.discount,

            category_id: req.body.category_id

        }


        if (image) {
            updateData.image = image
        }


        const update = await productModel.findByIdAndUpdate(

            req.params.id,

            updateData,

            { new: true }

        )


        return res.json({

            statusCode: statusCode.OK,

            success: true,

            message: "Product updated successfully!!",

            data: update

        })


    } catch (error) {

        return res.json({

            statusCode: statusCode.INTERNAL_SERVER_ERROR,

            success: false,

            message: error.message

        })

    }

}

// delete product
module.exports.deleteProduct = async (req, res) => {

    try {


        const del = await productModel.findByIdAndDelete(
            req.params.id
        )


        return res.json({

            statusCode: statusCode.OK,

            success: true,

            message: "Product deleted successfully!!",

            data: del

        })


    } catch (error) {

        return res.json({

            statusCode: statusCode.INTERNAL_SERVER_ERROR,

            success: false,

            message: error.message

        })

    }

}

// status update
module.exports.updateStatus = async (req, res) => {
    try {
        const update = await productModel.findByIdAndUpdate( req.params.id,{status: req.body.status}, {new: true})
        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "Status updated successfully!!",
            data: update
        })
    } catch (error) {
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message

        })

    }

}
// search
module.exports.searchProduct = async (req, res) => {
    try {

        const {
            name,
            category,
            status
        } = req.body;

        let filter = {};

        if (name) {
            const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.name = {
                $regex: escapedName,
                $options: "i"
            };
        }

        if (category) {
            filter.category_id = category;
        }

        if (status !== undefined && status !== "") {
            filter.status = status === "true" || status === true;
        }

        const products = await productModel.find(filter)
            .populate("category_id");

        return res.json({
            success: true,
            data: products
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
}

// get all
module.exports.getAllProduct = async (req, res) => {

    try {

        const products = await productModel.find().sort({createdAt:-1}).limit(8)
            .populate("category_id")


        return res.json({

            statusCode: statusCode.OK,

            success: true,

            message: "All products fetched successfully!!",

            data: products

        })


    } catch (error) {

        return res.json({

            statusCode: statusCode.INTERNAL_SERVER_ERROR,

            success: false,

            message: error.message

        })

    }

}

module.exports.getAllcategory = async (req, res) => {
    try {
        const findCategory = await categoryModel.find({status:true}).sort({ createdAt: -1 })
        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "all category find successfully",
            data: findCategory
        })

    } catch (error) {
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        })
    }
}

// get one
module.exports.getOneProduct = async (req, res) => {

    try {
        const product = await productModel.findById(req.params.id).populate("category_id")
        if (!product) {
            return res.json({
                statusCode: 404,
                success: false,
                message: "Product not found"
            })
        }
        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "Product fetched successfully",
            data: product
        })
    } catch (error) {
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        })
    }
}

// const productModel = require("../models/productModel");

module.exports. getProductsByCategory = async (req, res) => {
  try {    console.log("Category ID:", req.params.id);
    const products = await productModel.find({category_id: req.params.id,status: true}).populate("category_id");
   console.log("Products:", products);
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

