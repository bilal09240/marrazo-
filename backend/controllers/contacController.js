const contactModel=require("../models/contactModel")
const statusCode = require("http-status");


module.exports.addContact=async(req,res)=>{
    try {
        const find=await contactModel.findOne({email:req.body.email})
        if(find){
            return res.json({
             statusCode: status.CONFLICT,
             success:false,
             message:"email is already exist"
        })
        } else{
            const add=await contactModel.create(req.body)
            await add.save()
            return res.json({
                statusCode: statusCode.OK,
                            success:true,
                            message:"comment added successfully!!",
                            data:add
            })
        }
    } catch (error) {
         return res.json({
                    statusCode:statusCode.INTERNAL_SERVER_ERROR,
                    success:false,
                    message:error.message
                })
    }
}

// get all
module.exports.getAll=async(req,res)=>{
    try {
        const find=await contactModel.find().sort({createdAt:-1})
        return res.json({
            statusCode:statusCode.OK,
            success:true,
            message:"All queries fetch successfully",
            data:find
        })
        
    } catch (error) {
      return res.json({
                    statusCode:statusCode.INTERNAL_SERVER_ERROR,
                    success:false,
                    message:error.message
                })
    }
}

// status update
module.exports.updateStatus=async(req,res)=>{
    try {
        const update=await contactModel.findByIdAndUpdate(req.params.id,{status:req.body.status}, { new: true })
        return res.json({
            statusCode:statusCode.OK,
            success:true,
            message:"status update successfully",
            data:update

        })
    } catch (error) {
           return res.json({
                    statusCode:statusCode.INTERNAL_SERVER_ERROR,
                    success:false,
                    message:error.message
                })
    }
}

// search
module.exports.searchContact = async (req, res) => {
    try {
        const { name, email, status } = req.body;
        let filter = {};
        if (name) {
            filter.name = {
                $regex: name,
                $options: "i"
            };
        }
        if (email) {
            filter.email = {
                $regex: email,
                $options: "i"
            };
        }
        if (status !== "") {
            filter.status = status === "true";
        }
        const find = await contactModel.find(filter).sort({ createdAt: -1 });
        return res.json({
            statusCode: statusCode.OK,
            success: true,
            message: "Search data fetched successfully",
            data: find
        });
    } catch (error) {
        return res.json({
            statusCode: statusCode.INTERNAL_SERVER_ERROR,
            success: false,
            message: error.message
        });
    }
};
