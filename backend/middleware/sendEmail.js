require("dotenv").config();
const nodemailer = require("nodemailer");

var transporter = nodemailer.createTransport(
    {
        service: 'gmail',
        host: "smtp.gmail.com",
        port: 465, // Use 465 for secure: true
        secure: true,
        auth: {
            user: process.env.AUTHUSERNAME,
            pass: process.env.PASSWORD
        }
    }
);

const sendEmail = (to, subject,html) => {
    const mailOptions = {
        from: process.env.AUTHUSERNAME,
        to: to,
        subject: subject,
        
        html: html,
    };
    return transporter.sendMail(mailOptions);
};console.log("AUTHUSERNAME:", process.env.AUTHUSERNAME);
console.log("PASSWORD:", process.env.PASSWORD);

module.exports = { transporter, sendEmail };