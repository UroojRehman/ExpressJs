import nodemailer from 'nodemailer'
export const sendingMail = async(to, subject, text)=>{
    try {
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: "your email address",
                pass: "your app password"
            }
        });
        await transporter.sendMail({
            from: "uroojrehman491@gmail.com",
            to: to,
            subject: subject,
            text: text
        })
    } catch (error) {
        console.log(error)
    }
}