function createOtp() {
    const otp = Math.trunc(Math.random() * 10000);
    if (otp < 1000) {
        otp += "0"
    }
    return otp;
}
module.exports = createOtp