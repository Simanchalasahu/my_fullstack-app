const express = require("express")
const { handleCreateOtp, handleVerifyOtp, handleChangePassword, handleResendOtp } = require("../Controller/otpController")

const otpRouter = express.Router()

otpRouter.post("/createOtp", handleCreateOtp)
otpRouter.post("/verify", handleVerifyOtp)
otpRouter.patch("/changePassword", handleChangePassword)
otpRouter.post("/resendOtp", handleResendOtp)

module.exports = otpRouter;