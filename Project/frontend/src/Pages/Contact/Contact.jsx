import React from 'react'
import "./Contact.css"
import { useState } from 'react'
import axios from 'axios'

const Contact = () => {
 const [name, setName] = useState("")
 const [email, setEmail] = useState("")
 const [subject, setSubject] = useState("")
 const [message, setMessage] = useState("")

 const Emailsend = async(e)=>{
    e.preventDefault()
    try {
        const res = await axios.post("http://localhost:3000/project/sendemail",{name, email, subject, message})
        alert(res.data.message)
    } catch (error) {
        console.log(error)
    }
 }
  return (
    <div>
      {/* <!-- From Uiverse.io by Yaya12085 -->  */}
<form className="form" onSubmit={Emailsend}>
    <p className="title">Contact Us </p>
    <p className="message">Feel free to ask any queries... </p>
        <label>
            <input required="" placeholder="" type="text" className="input" onChange={(e)=>{setName(e.target.value)}}/>
            <span>UserName</span>
        </label>

        
            
    <label>
        <input required="" placeholder="" type="email" className="input" onChange={(e)=>{setEmail(e.target.value)}}/>
        <span>Email</span>
    </label> 
 
        
    <label>
        <textarea name="" id="" className="input" onChange={(e)=>{setMessage(e.target.value)}}></textarea>
        <span>Feedback</span>
    </label>
   
    <button className="submit">Submit</button>
</form>
    </div>
  )
}

export default Contact
