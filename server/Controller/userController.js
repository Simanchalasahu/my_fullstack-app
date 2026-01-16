const USER = require("../models/userModel");
const bcrypt = require("bcrypt")
const { checkPassword } = require("../utils/passwordChecking");
const jwt = require("jsonwebtoken")

const handleSignup = async (req, res) => {
    if (req.body == undefined) {
        return res.status(400).json({ status: false, message: "For signup please send data" })
    }
    const { email, name, password, dob, number, address, gender } = req.body;
    if (!email || !name || !password || !dob || !number || !address || !gender) {
        return res.status(400).json({ status: false, message: "Provide all the inputs" })
    }
    try {
        const isUser = await USER.findOne({ email })
        if (isUser) {
            return res.status(400).json({ status: false, message: "User with this email already Exist" })
        }
        const isUserNum = await USER.findOne({ number })
        if (isUserNum) {
            return res.status(400).json({ status: false, message: "User with this number already Exist" })
        }
        const strongPassword = checkPassword(password)
        if (!strongPassword) {
            return res.status(400).json({ status: false, message: "Please give a Strong Password " })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        await USER.insertOne({ email, password: hashPassword, name, dob, number, address, gender })
        return res.status(201).json({ status: true, message: "User created successfully" })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleLogin = async (req, res) => {
    if (req.body == undefined) {
        return res.status(400).json({ status: false, message: "For login please send data" })
    }
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ status: false, message: "Provide all the inputs" })
    }
    try {
        const isUser = await USER.findOne({ email })
        if (!isUser) {
            return res.status(400).json({ status: false, message: "Invalid email" })
        }
        const isMatched = await bcrypt.compare(password, isUser.password)
        if (!isMatched) {
            return res.status(400).json({ status: false, message: "Invalid password" })
        }
        const payload = { email, _id: isUser._id }
        const token = jwt.sign(payload, process.env.TOKEN_SECRET_KEY, { expiresIn: "1h" })
        return res.status(200).json({ status: true, message: "Login Successfully", token })
    } catch (error) {
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleGetUser = async (req, res) => {
    const { email } = req.payload;
    try {
        const isUser = await USER.findOne({ email }, { password: 0 })
        return res.status(200).json({ status: true, user: isUser })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ status: false, message: "server side error" })
    }
}
const handleEditProfile = async (req, res) => {
    if (req.body == undefined) {
        return res.status(400).json({ status: false, message: "For Edit data are required" })
    }
    const { email } = req.payload;
    const { name, gender, number, dob, address } = req.body;
    if (!name || !gender || !number || !dob || !address) {
        return res.status(400).json({ status: false, message: "Provide all Inputs" })
    }
    try {
        const isUser = await USER.findOne({ email });
        if (!isUser) {
            return res.status(400).json({ status: false, message: "with this email no user is there" })
        }
        isUser.name = name;
        isUser.number = number;
        isUser.gender = gender
        isUser.dob = dob;
        isUser.address = address;
        await isUser.save()
        return res.status(200).json({ status: true, message: "Your Profile updated" })
    } catch (error) {
        // console.log(error)
        return res.status(500).json({ status: false, message: "server side error" })
    }

}

module.exports = { handleSignup, handleLogin, handleGetUser, handleEditProfile }