const express = require("express")
const router = express.Router()
const upload = require("../middleware/upload")
const productController=require("../controllers/productController")

router.post("/add-product",upload.single("image"),productController.addProduct)

router.put("/update-product/:id",upload.single("image"),productController.updateProduct)

router.delete("/delete/:id",productController.deleteProduct)

router.put("/status/:id",productController.updateStatus)
router.post("/search-product", productController.searchProduct)
router.get("/get", productController.getAllProduct)
router.get("/category-list", productController.getAllcategory)
router.get("/getone-product/:id", productController.getOneProduct)
router.get("/products/category/:id", productController.getProductsByCategory);

module.exports=router