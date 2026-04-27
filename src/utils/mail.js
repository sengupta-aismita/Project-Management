import Mailgen from 'mailgen';
import nodemailer from "nodemailer";

const sendEmail = async(options) =>{
    const mailGenerator = new Mailgen({
        theme: "default",
        product:{
            name: "Task Manager",
            link: "https://taskmanagelink.com"
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHtml = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth:{
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from : "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }
    
    try{
        await transporter.sendMail(mail)

    }catch(err){
        console.error("Email service failed. Make sure you have provided your MAILTRAP credentials in the .env file");
        console.error("Error: ", err);
        
    }
}


const emailVerificationMailgenContent = (username, verificationUrl) =>{
    return {
        body: {
            name:username,
            intro: "Welcome to our App! We're excited to have you on board.",
            action:{
                instructions: "To verify your email please click on the following button",
                button: {
                    color: "#860d26",
                    text: "Verify your email",
                    link: verificationUrl
                }
            },
            outro: "Need help? Have questions? Just reply to this email we'd love to help"
        }
    }

}

const forgotPasswordMailgenContent = (username, passwordResetUrl) =>{
    return {
        body: {
            name:username,
            intro: "We got a request to reset the password of your account.",
            action:{
                instructions: "To reset your password please click on the following link",
                button: {
                    color: "#0f0d9c",
                    text: "Reset password",
                    link: passwordResetUrl
                }
            },
            outro: "Need help? Have questions? Just reply to this email we'd love to help"
        }
    }

}

export{
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,
    sendEmail
}