const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String },
    number: { type: Number, required: true, unique: true },
    dob: { type: String },
    address: { type: String },
    gender: { type: String }
})

const USER = mongoose.model("user", userSchema)

module.exports = USER;