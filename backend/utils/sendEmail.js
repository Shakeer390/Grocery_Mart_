
const nodemailer = require('nodemailer')
const dotEnv = require('dotenv')
dotEnv.config()

const sendEmail = async (toString, subject, text) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth:{
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    })

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to:toString,
        subject:subject,
        text:text
    })
}

module.exports = sendEmail