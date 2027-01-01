const userModel = require('../models/userModels')
const { status } = require("http-status");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const { sendEmail } = require("../middleware/sendEmail");

// user registration
module.exports.userRegister= async(req,res)=>{
try {
    const {email,password}=req.body
    const find=await userModel.findOne({email:email})
    if(find){
        return res.json({
             statusCode: status.CONFLICT,
             success:false,
             message:"email is already exist"
        })
    } else{
        const hashPassword=await bcrypt.hash(password,10)
        const image=req?.file?.filename||""
        const createUser=await userModel.create({...req.body,password:hashPassword,image:image})
          return res.json({
                success: true,
                statusCode: status.CREATED,
                message: "User Register successfully!",
                data:createUser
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

// user login
module.exports.userLogin = async (req, res) => {
    try {

        console.log("Body =", req.body);

        const { email, password } = req.body;

        console.log("Email received =", email);

        const find = await userModel.findOne({ email });

        console.log("User Found =", find);

        if (!find) {
            return res.json({
                success: false,
                message: "email is not found"
            });
        }

        const checkPassword = await bcrypt.compare(password, find.password);

        if (!checkPassword) {
            return res.json({
                success: false,
                message: "Password Incorrect"
            });
        }

        const token = jwt.sign(
            { id: find._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        return res.json({
            success: true,
            token
        });

    } catch (error) {
        console.log(error);
    }
};
// forgot password
module.exports.forgotPassword = async (req, res) => {
    try {

        const { email } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({
                success: false,
                message: "Email not found"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/+$/, "");
        const link = `${frontendUrl}/reset-password/${token}`;

        const html = `
            <h2>Reset Password</h2>
            <p>Click the button below to reset your password.</p>

            <a href="${link}">
                Reset Password
            </a>
        `;

        await sendEmail(
            email,
            "Reset Password",
            html
        );

        return res.json({
            success: true,
            message: "Reset link sent successfully to your Email"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
};
//  reset password
module.exports.resetPassword = async (req, res) => {
    try {

        const { token } = req.params;
        const { password, confirmPassword } = req.body;

        // Check password match
        if (password !== confirmPassword) {
            return res.json({
                success: false,
                message: "Password and Confirm Password do not match"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Hash password
        const hashPassword = await bcrypt.hash(password, 10);

        // Update password
        await userModel.findByIdAndUpdate(decoded.id, {
            password: hashPassword
        });

        return res.json({
            success: true,
            message: "Password Updated Successfully"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: "Invalid or Expired Link"
        });

    }
};
