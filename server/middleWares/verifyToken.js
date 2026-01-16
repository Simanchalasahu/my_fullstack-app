const jwt = require("jsonwebtoken")

async function verifyToken(req, res, next) {
    const barerToken = req.headers.authorization
    if (!barerToken) {
        return res.status(401).json({ message: "Access Denied" })
    }
    try {
        const token = barerToken.split(" ")[1]
        const payload = jwt.verify(token, "MERN")
        req.payload = payload
        next();
    } catch (error) {
        return res.status(403).json({ status: false, message: "Invalid or expired Token" })
    }
}
module.exports = { verifyToken }