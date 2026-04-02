import nodemailer from 'nodemailer'
import 'dotenv/config'

export const sendOtpMail = async (otp, email) => {

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS 
        }
    });

    const mailConfigurations = {
        from: process.env.MAIL_USER, // ✅ fixed
        to: email,
        subject: 'Password Reset OTP',
        html: `<p>Your OTP for password reset is: <b>${otp}</b></p>`
    };

    transporter.sendMail(mailConfigurations, function(error, info){
        if (error) {
            console.log("OTP Email Error:", error);
        } else {
            console.log("OTP Sent Successfully");
        }
    });
}