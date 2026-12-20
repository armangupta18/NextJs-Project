import nodemailer from "nodemailer";
import User from "@/models/userModel"
import bcryptjs from "bcryptjs";


// We need 3 things from user to sendEmail - email, emailType(verify email, forgot password token email)
export const sendEmail = async ({ email, emailType, userId }: any) => {
    try {
        // S1 -> create a hashed token using bcryptjs (Basically token generation value)
        const hashedToken = await bcryptjs.hash(userId.toString(), 10)
        
        // S2 Update user, emailType - verify token
        // Find by id looks for a id and update the values
        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, {
              verifyToken: hashedToken,
              verifyTokenExpiry: Date.now() + 3600000,
            });
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, {
              forgetPasswordToken: hashedToken,
              forgetPasswordTokenExpiry: Date.now() + 3600000,
            });
        }
        
        const transporter = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "091346d3ac9e02",
                pass: "c311e9cdf77ba1"
            }
        });

        const mailOptions = {
          from: "armangupta1511@gamil.com",
          to: email,
          subject:
            emailType === "VERIFY"
              ? "Verify your email"
              : "Reset your password",
          html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/verifyemail?token=${hashedToken}
            </p>`,
        };

        const mailresponse = await transporter.sendMail(mailOptions);
        return mailresponse;
    } catch (error:any) {
        throw new Error(error.message);
    }
}