const userModel = require('../models/userModels')
const { status } = require("http-status");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")


const userRegister = async (req, res) => {
  try {
    const { email, password } = req.body
    //  console.log("ggggggggggg",req.body)
    // return false
    const check = await userModel.findOne({ email: email })
    if (check) {
      return res.json({
        success: false,
        statusCode: status.CONFLICT,
        message: "User Already Exists With this email!!",
        data: {}
      })
    } else {
      const hashedPassword = await bcrypt.hash(password, 10)
      const image = req?.file?.filename || ""
      const createdUser = await userModel.create({ ...req.body, password: hashedPassword, image: image })

      return res.json({
        success: true,
        statusCode: status.CREATED,
        message: "User Register successfully!",
        // data:createdUser
      })

    }
  } catch (error) {
    console.log(error.message)
    res.json({
      success: false,
      statusCode: status.INTERNAL_SERVER_ERROR,
      message: error.message
    })

  }
}

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await userModel.findOne({ email: email })
    if (!user) {
      return res.json({
        success: false,
        statusCode: status.NOT_FOUND,
        message: "Incorrect Email!!!"
      })
    } else {
      const verify = await bcrypt.compare(password, user.password)
      if (!verify) {
        return res.json({
          success: false,
          statusCode: status.NOT_FOUND,
          message: "Password Incorrect !!"
        })
      } else {
        if (user.role === "admin") {
          const token = await jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
          )

          return res.json({
            success: true,
            statusCode: status.OK,
            message: "Login Successfully!!",
            token: token
          })
        } else {
          return res.json({
            status: false,
            statusCode: status.UNAUTHORIZED,
            message: "Contact To Owner!! Unauthorized Access"
          })
        }
      }
    }
  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      statusCode: 500,
      success: false,
      message: "Server error!! Try again!",
      data: []
    })
  }
}

const myProfile = async (req, res) => {
  try {
    const { id } = req.user
    const userData = await userModel.findById(id, { _id: 0, password: 0 })
    return res.json({
      success: true,
      statusCode: 200,
      message: "Data Fetch successfully",
      data: userData
    })
  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      statusCode: 500,
      success: false,
      message: "Server error!! Try again!",
      data: []
    })
  }
}

const updateProfile = async (req, res) => {

  try {
    const { id } = req.user
    const upData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      phone_no: req.body.phone_no,
      address: req.body.address

    }
    if (req.file) {
      upData.image = req.file.filename
    }

    const updated = await userModel.findByIdAndUpdate(

      id,

      upData,

      { new: true }

    )


    return res.json({

      success: true,

      statusCode: status.OK,

      message: "Profile Updated successfully!!",

      data: updated

    })


  }

  catch (error) {

    console.log(error.message)

    return res.json({

      success: false,

      message: error.message

    })

  }

}

const changePassword = async (req, res) => {
  try {
    const { id } = req.user;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Check New Password and Confirm Password
    if (newPassword !== confirmPassword) {
      return res.json({
        success: false,
        statusCode: status.BAD_REQUEST,
        message: "New Password and Confirm Password do not match",
      });
    }

    const data = await userModel.findById(id);

    const check = await bcrypt.compare(currentPassword, data.password);

    if (!check) {
      return res.json({
        success: false,
        statusCode: status.BAD_REQUEST,
        message: "Incorrect Current Password!!",
      });
    }

    const hashedNewPass = await bcrypt.hash(newPassword, 10);

    await userModel.findByIdAndUpdate(id, {
      password: hashedNewPass,
    });

    return res.json({
      success: true,
      statusCode: status.OK,
      message: "Password Changed Successfully",
    });

  } catch (error) {
    console.log("error:", error.message);

    return res.json({
      success: false,
      statusCode: status.INTERNAL_SERVER_ERROR,
      message: "Internal Server Error! Try again !!",
    });
  }
};

const allUsers = async (req, res) => {
  try {
    const users = await userModel.find({ role: "user" }).sort({ createdAt: -1 })
    res.json({
      success: true,
      statusCode: status.OK,
      message: "Users Fetched Successfully!!",
      data: users
    })
  } catch (error) {
    console.log("error: ", error.message)
    res.json({
      success: false,
      statusCode: status.INTERNAL_SERVER_ERROR,
      message: "Internal Server Error! Try again !!"
    })
  }
}
const oneUser = async (req, res) => {
  try {
    const users = await userModel.findById(req.params.id)
    res.json({
      success: true,
      statusCode: status.OK,
      message: "Users Fetched Successfully!!",
      data: users
    })
  } catch (error) {
    console.log("error: ", error.message)
    res.json({
      success: false,
      statusCode: status.INTERNAL_SERVER_ERROR,
      message: error.message
    })
  }

}
// search user
const searchUser = async (req, res) => {

  try {

    const filter = req.body

    let query = {
      role: "user"
    }


    if (filter.firstName) {

      query.first_name = {
        $regex: `^${filter.firstName}`,
        $options: "i"
      }

    }


    if (filter.lastName) {

      query.last_name = {
        $regex: `^${filter.lastName}`,
        $options: "i"
      }

    }


    if (filter.email) {

      query.email = {
        $regex: `^${filter.email}`,
        $options: "i"
      }

    }


    if (filter.phoneNo) {

      query.phone_no = {
        $regex: `^${filter.phoneNo}`,
        $options: "i"
      }

    }


    if (filter.status) {

      query.status = filter.status === "true"

    }



    const users = await userModel.find(query, {
      _id: 0,
      password: 0
    })
      .sort({
        createdAt: -1
      })


    res.json({
      success: true,
      statuscode: status.OK,
      message: "User found successfully",
      data: users
    })


  } catch (error) {

    res.json({
      success: false,
      statuscode: status.INTERNAL_SERVER_ERROR,
      message: error.message,
      data: []
    })

  }
}
// update user
const updateUser = async (req, res) => {
  try {
    const upData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      email: req.body.email,
      phone_no: req.body.phone_no,
      address: req.body.address,
      status: req.body.status

    }
    if (req.file) {
      upData.image = req.file.filename
    }
    const updated = await userModel.findByIdAndUpdate(req.params.id, upData, { new: true })
    res.json({
      success: true,
      statusCode: status.OK,
      message: "Customer updated",
      data: updated
    })
  }
  catch (error) {
    console.log(error.message)
    res.json({
      success: false,
      message: error.message
    })
  }
}

// delete user
const deleteUser = async (req, res) => {
  try {

    const users = await userModel.findById(req.params.id)

    if (!users) {
      return res.json({
        success: false,
        statusCode: status.NOT_FOUND,
        message: "User not found"
      })
    }


    await userModel.findByIdAndDelete(req.params.id)


    res.json({
      success: true,
      statusCode: status.OK,
      message: "User Deleted Successfully!!"
    })


  } catch (error) {

    console.log("error: ", error.message)

    res.json({
      success: false,
      statusCode: status.INTERNAL_SERVER_ERROR,
      message: error.message
    })

  }
}


module.exports = {
  userRegister,
  userLogin,
  myProfile,
  changePassword,
  allUsers,
  updateProfile,
  searchUser,
  oneUser,
  updateUser,
  deleteUser
}