const express = require("express");
const { handleSignup, handleLogin, handleGetUser, handleEditProfile } = require("../Controller/userController");
const { verifyToken } = require("../middleWares/verifyToken");

const userRouter = express.Router();

userRouter.post("/signup", handleSignup)
userRouter.post("/login", handleLogin)
userRouter.get("/", verifyToken, handleGetUser)
userRouter.patch("/editProfile", verifyToken, handleEditProfile)
module.exports = userRouter;