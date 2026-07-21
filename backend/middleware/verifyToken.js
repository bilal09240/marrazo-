const status = require("http-status");
const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.json({
                success: false,
                statusCode: status.BAD_REQUEST,
                message: "Token not found"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        console.log(error.message);
        res.json({
            success: false,
            statusCode: status.BAD_REQUEST,
            message: "Invalid token"
        });
    }
};

module.exports = verifyToken;