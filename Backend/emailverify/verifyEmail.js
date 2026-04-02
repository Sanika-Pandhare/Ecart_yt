// import nodemailer from 'nodemailer'
// import 'dotenv/config'

// export const verifyEmail = (token, email) => {

//     const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//             user: process.env.MAIL_USER,
//             pass: process.env.MAIL_PASS 
//         }
//     });

//     const mailConfigurations = {
//         from: process.env.MAIL_USER,
//         to: email,
//         subject: 'Email Verification',
//         text: `Hi! There,
// Please verify your email using the link:
// http://localhost:5173/verify/${token}
// Thanks`
//     };

//     transporter.sendMail(mailConfigurations, function(error, info){
//         if (error) {
//             console.log("Email error:", error);
//         } else {
//             console.log('Email Sent Successfully');
//         }
//     });
// }

import nodemailer from 'nodemailer'
import 'dotenv/config'

export const verifyEmail = (token, email) => {

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS 
        }
    });

    const mailConfigurations = {
        from: process.env.MAIL_USER,
        to: email,
        subject: 'Email Verification',
        html: `
            <h3>Email Verification</h3>
            <p>Hi! Please click the button below to verify your email:</p>
            <a href="http://localhost:5173/verify/${token}" 
               style="padding:10px 20px; background-color:#4CAF50; color:white; text-decoration:none; border-radius:5px;">
               Verify Email
            </a>
        `
    };

    transporter.sendMail(mailConfigurations, function(error, info){
        if (error) {
            console.log("Email error:", error);
        } else {
            console.log('Email Sent Successfully');
        }
    });
}