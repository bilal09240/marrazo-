
const dotenv = require("dotenv")
const express = require("express")
const app = express()
const connectDB = require("./config/db")
const router = require("./routers/router")
// const categoryRoute=require()
const cors = require('cors')

dotenv.config()
// const result = dotenv.config();

// console.log(result);
// console.log(process.env.AUTHUSERNAME);
app.use(cors());
app.get("/", (req, res) => {
  res.send("Marrazo Backend is Running 🚀");
});
app.use(express.json())
app.use(router)
app.use(require("./routers/categoryRoute"))
app.use(require("./routers/productRoute"))
app.use("/uploads", express.static("uploads/"))
const PORT = process.env.PORT || 5000;


connectDB().then(app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
}))