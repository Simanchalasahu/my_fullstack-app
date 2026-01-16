const Otp = require("../models/otpModel");
const USER = require("../models/userModel");
const createOtp = require("../utils/createOtp");
const sendEmail = require("../utils/nodemailer");
const { checkPassword } = require("../utils/passwordChecking");
const bcrypt = require("bcrypt")

const handleCreateOtp = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ status: false, message: "Please provide all inputs" })
    }
    try {
        const isUser = await USER.findOne({ email });
        if (!isUser) {
            return res.status(400).json({ status: false, message: "Invalid Email" })
        }
        const otp = createOtp();
        sendEmail(email, otp);
        const isUserOtp = await Otp.findOne({ email })
        if (!isUserOtp) {
            await Otp.insertOne({ email, otp })
        } else {
            isUserOtp.otp = otp;
            await isUserOtp.save();
        }
        return res.status(200).json({ status: true, message: "Otp has be send to this Email" })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleResendOtp = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ status: false, message: "Provide Inputs" })
    }
    try {
        const isUser = await Otp.findOne({ email });
        if (!isUser) {
            return res.status(400).json({ status: false, message: "Invalid Email" })
        }
        const otp = createOtp()
        sendEmail(email, otp)
        isUser.otp = otp;
        await isUser.save();
        return res.status(200).json({ status: true, message: "Otp send Successfully" })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleVerifyOtp = async (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) {
        return res.status(400).json({ status: false, message: "Please Provide input fields" })
    }
    try {
        const isUser = await Otp.findOne({ email })
        if (!isUser) {
            return res.status(400).json({ status: false, message: "Invalid email" })
        }
        if (otp != isUser.otp) {
            return res.status(400).json({ status: false, message: "Invalid Otp" })
        }
        return res.status(200).json({ status: true, message: "Now you can change Your Password" })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleChangePassword = async (req, res) => {
    const { email, password, confPassword } = req.body;
    if (!email || !password || !confPassword) {
        return res.status(400).json({ status: false, message: "Please Provide input fields" })
    }
    if (password != confPassword) {
        return res.status(400).json({ status: false, message: " password and confirm password should be same" })
    }
    const strongPassword = checkPassword(password)
    if (!strongPassword) {
        return res.status(400).json({ status: false, message: "Please give a Strong Password " })
    }
    try {
        const isUser = await USER.findOne({ email });
        if (!isUser) {
            return res.status(400).json({ status: false, message: "Invalid Email" })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        isUser.password = hashPassword;
        await isUser.save();
        return res.status(200).json({ status: true, message: "Password Changed Successfully" })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
module.exports = { handleCreateOtp, handleVerifyOtp, handleChangePassword, handleResendOtp }