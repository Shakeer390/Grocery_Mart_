
const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const sendEmail = require('../utils/sendEmail')
const generateToken = require('../utils/generateToken')
const dotEnv = require('dotenv')
dotEnv.config()

exports.register = async(req,res) => {
    try{
        const {name,email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }

        const hassedPassword = await bcrypt.hash(password,10);
        const user = await User.create({
            name,email,password:hassedPassword,role:"user"
        });
        res.status(201).json({message:"User registered successfully", user})
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.login = async(req,res) => {
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User not found"})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({msg:"Wrong password"})
        }

        const token = generateToken(user);
        res.json({message:"Login successful", token,user})
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.forgotPassword = async(req,res) => {
    try{
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        const otp = Math.floor(100000 + Math.random() * 900000)

        user.otp = otp;
        user.otpExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();
        await sendEmail(email, "Forgot Password OTP",`Your OTP is ${otp}`);
        res.json({msg:"OTP sent to email"})
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.resetPassword = async(req,res) => {
    try{
        const {email, otp, newPassword} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"})
        }

        if(user.otp != otp || user.otpExpiry < Date.now()){
            return res.status(400).json({msg:"Invalid or expired OTP"})
        }

        const hassedPassword = await bcrypt.hash(newPassword,10);
        user.password = hassedPassword;
        user.otp = null;
        user.otpExpiry = null;
        await user.save();
        res.json({msg:"Password reset successfully"})
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}
