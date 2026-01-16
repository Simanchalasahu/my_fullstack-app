const express = require("express")
const mongoose = require("mongoose")
const userRouter = require("./Routes/userRouter")
const cors = require("cors")
const noteRouter = require("./Routes/notesRouter")
const otpRouter = require("./Routes/otpRouter")
const app = express()
require("dotenv/config")

mongoose.connect("mongodb://localhost:27017/USER").then(() => {
    console.log("Mongo DB connected")
}).catch(() => {
    console.log("MONGO DB NOT CONNECTED")
})
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())
app.use("/api/v1/user", userRouter)
app.use("/api/v1/note", noteRouter)
app.use("/api/v1/otp", otpRouter)

app.listen(8000, () => {
    console.log("server started at http://localhost:8000")
})