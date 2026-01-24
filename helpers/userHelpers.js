import nodemailer from "nodemailer"

const generateOtp = ()=> {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

const sendVerificationMail = async (email,otp)=>{
    try {
        const transporter = nodemailer.createTransport({
              service: "gmail",
              port: 587,
              secure: false,
              requireTLS: true,
              auth: {
                user: process.env.NODEMAILER_EMAIL,
                pass: process.env.NODEMAILER_PASSWORD
              },
              tls: {
                rejectUnauthorized: false
              }
            });
        
            const info =  await transporter.sendMail({
              from: process.env.NODEMAILER_EMAIL,
              to: email,
              subject: "Verify your account",
              html: `<b>Your OTP is: ${otp}</b>`
            });
            return info.accepted.length > 0;

    } catch (error) {
         console.error("Error sending email:", error);
    return false;
    }
}

export default{
generateOtp,
sendVerificationMail

} 