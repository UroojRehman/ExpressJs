import { sendingMail } from "../helpers/email.mjs";

// http://localhost:3000/project/sendemail

export const emailsending = async(req,res)=>{
try {
    // const {name, email, subject, message} = req.body;
    const {name, email} = req.body;
    const subj = "Thank You for Contacting Us"
    const message = `<b>Dear ${name}</b><br>
    Thankyou for contacting us. your feedback is truely valuable...
    `
    await sendingMail(email, subj, message)
    res.send({message: "Thankyou for contacting Us. You'll recieve an email shortly.."})
} catch (error) {
    res.send({ErrorMessage: error.message})
}
}