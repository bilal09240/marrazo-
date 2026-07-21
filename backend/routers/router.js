const express = require("express")
const router = express.Router()
const controller = require('../controllers/controller')
const upload = require("../middleware/upload")
const verifyToken = require("../middleware/verifyToken")
const userController=require("../controllers/userController")
const contactController=require("../controllers/contacController")
const cartController=require("../controllers/cartController")
const orderController=require("../controllers/orderController")


router.post("/register",upload.single("image"),controller.userRegister)
router.post("/login",controller.userLogin)
router.post("/my-profile",verifyToken,controller.myProfile)
router.post("/change-password",verifyToken,controller.changePassword)
router.post("/all-users",controller.allUsers)
router.put(
"/update-profile",upload.single("image"),verifyToken,controller.updateProfile)
router.post("/search",controller.searchUser)
router.get("/get-user/:id",controller.oneUser)
router.put("/update-user/:id",upload.single("image"),controller.updateUser)
router.delete("/delete-user/:id", controller.deleteUser)

// user route
router.post("/user-register",upload.single("image"),userController.userRegister)
router.post("/user-login",userController.userLogin)

// contact us
router.post("/contacts-us",contactController.addContact)
router.get("/allcontact",contactController.getAll)
router.put("/contact-status/:id",contactController.updateStatus)
router.post("/search-contact",contactController.searchContact)

// add to cart
router.post("/add-cart", verifyToken, cartController.addCart);
router.get("/get-cart", verifyToken, cartController.getCart);
router.delete("/delete-cart/:id", verifyToken, cartController.deleteCart);

// order
router.get("/my-orders",verifyToken,orderController.myOrders);
router.post("/place-order",verifyToken,orderController.placeOrder)
router.get("/all-orders",verifyToken,orderController.getAllOrders);
router.put("/update-order-status",verifyToken,orderController.updateOrderStatus);
router.post( "/search-orders",verifyToken,orderController.searchOrders);
// forgot password
router.post("/forgot-password", userController.forgotPassword);
router.post("/reset-password/:token",userController.resetPassword);





module.exports=router