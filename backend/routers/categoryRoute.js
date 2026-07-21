const express = require("express")
const router = express.Router()
const upload = require("../middleware/upload")
const categoryController=require('../controllers/categorycontroller')



router.post('/add',upload.single("image"),categoryController.addCategory)
router.post('/get',categoryController.getAllcategory)
router.get('/getone/:id',categoryController.getOnecategory)
router.put("/update-category/:id", upload.single("image"), categoryController.updateCategory)
router.delete("/delete-category/:id", categoryController.deleteCategory)
router.post("/search-category",  categoryController.searchCategory)

module.exports=router