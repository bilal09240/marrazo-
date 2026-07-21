const categoryModel=require('../models/categoryModel')
const  statusCode = require("http-status");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const productModel=require("../models/productModel")
// category add

module.exports.addCategory = async(req,res)=>{

    try {

        const image = req?.file?.filename || ""
        const add = await categoryModel.create({

            name: req.body.name,
            description: req.body.description,
            image: image
        })
        return res.json({
            statusCode: statusCode.OK,
            success:true,
            message:"category added successfully!!",
            data:add
        })
    }
    catch(error){
        return res.json({
            statusCode:statusCode.INTERNAL_SERVER_ERROR,
            success:false,
            message:error.message
        })
    }
}

    

// get one cat
module.exports.getOnecategory = async (req,res) => {

    try {


        const categoryInfo = await categoryModel.findById(req.params.id)


        if(!categoryInfo){

            return res.json({

                statusCode:statusCode.NOT_FOUND,
                success:false,
                message:"category not found in DB"

            })

        }


        return res.json({

            statusCode:statusCode.OK,
            success:true,
            message:"category find successfully",
            data:categoryInfo

        })


    } catch(error){


        return res.json({

            statusCode:statusCode.INTERNAL_SERVER_ERROR,
            success:false,
            message:error.message

        })


    }

}

// get all
module.exports.getAllcategory=async(req,res)=>{
    try{
    const findCategory=await categoryModel.find({}).sort({createdAt:-1})
return res.json({
    statusCode:statusCode.OK,
    success:true,
    message:"all category find successfully",
    data:findCategory
})

    } catch(error){
          return res.json({
            statusCode:statusCode.INTERNAL_SERVER_ERROR,
            success:false,
            message:error.message
        })
    }
}

// update
module.exports.updateCategory = async(req,res)=>{
    try {
        const findCategory = await categoryModel.findById(req.params.id)
        if(!findCategory){
            return res.json({
                statusCode: statusCode.NOT_FOUND,
                success:false,
                message:"Category not found"
            })
        }
        const image = req?.file?.filename || findCategory.image
        const update = await categoryModel.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                description: req.body.description,
                image: image,
                  status:req.body.status
            },
            {
                new:true
            }
        )
        return res.json({
            statusCode: statusCode.OK,
            success:true,
            message:"Category updated successfully!!",
            data:update

        })
    }
    catch(error){
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success:false,
            message:error.message
        })
    }
}
// delete
module.exports.deleteCategory = async (req, res) => {

    try {

        const categoryInfo = await categoryModel.findById({
            _id: req.params.id
        });

        if (!categoryInfo) {

            return res.json({
                statusCode: statusCode.NOT_FOUND,
                success: false,
                message: "Category not found in DB"
            });

        }

        // Check if any product is using this category
        const productInfo = await productModel.findOne({
            category_id: req.params.id
        });

        if (productInfo) {

            return res.json({
                statusCode: statusCode.BAD_REQUEST,
                success: false,
                message: "This category cannot be deleted because it is assigned to one or more products."
            });

        }

        const deleteCategory = await categoryModel.findByIdAndDelete(
            req.params.id
        );

        return res.json({

            statusCode: statusCode.OK,
            success: true,
            message: "Category deleted successfully",
            data: deleteCategory

        });

    } catch (error) {

        return res.json({

            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message

        });

    }

};

// search
module.exports.searchCategory = async(req,res)=>{
    try {
        const filter = req.body
        let query = {}
        if(filter.name){
            query.name = {
                $regex:`^${filter.name}`,
                $options:"i"
            }
        }
        if(filter.description){
            query.description = {
                $regex:`^${filter.description}`,
                $options:"i"
            }

        }
        const category = await categoryModel.find(query)
        .sort({
            createdAt:-1
        })
        return res.json({
            statusCode: statusCode.OK,
            success:true,
            message:"Category found successfully",
            data:category
        })
    } catch(error){
        return res.json({
            statusCode:statusCode.INTERNAL_SERVER_ERROR,
            success:false,
            message:error.message,
            data:[]
        })
    }
}

