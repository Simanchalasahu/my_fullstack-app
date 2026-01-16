const nodemailer = require("nodemailer");

// Create a transporter using Ethereal test credentials.

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "simanchalasgd2005@gmail.com",
        pass: "hhsa xjdx heqp khml",
    },
});

// Send an email using async/await
async function sendEmail(email, otp) {
    const info = await transporter.sendMail({
        from: "simanchalasgd2005@gmail.com",
        to: email,
        subject: "Otp verification code",
        text: `Your OTP is ${otp} & its valid for 5 minutes`, // Plain-text version of the message
        html: `<b>Your OTP is ${otp} & its valid for 5 minutes</b>`, // HTML version of the message
    });

    console.log("Message sent:", info.messageId);
}

module.exports = sendEmail; 