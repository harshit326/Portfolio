import emailjs from "@emailjs/browser"
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast";
import { FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
const ContactForm = () => {
const [formdata,setFormdata]= useState({
    name:"",
    email:"",
    message:"",
})
const [error,setErrors]= useState({});
const [isSending,setIsSending]= useState(false)

const handleChange= (e)=>{
    const{name, value}= e.target;
    setFormdata({
        ...formdata,
        [name]: value,
    })
}
const validate= ()=>{
    let errors={};
    if (!formdata.name) errors.name= "Name is required"
    if (!formdata.email) {
errors.email="Email is required"

    }else if(!/\S+@\S+\.\S+/.test(formdata.email)){
        errors.email="Email is invalid"
    }
    if (!formdata.message) errors.message="Messages is required"
    return error;
}

const handleSubmit = (e)=>{
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length >0)
{
    setErrors(validationErrors);
}else{
    setErrors({});
    setIsSending(true)

emailjs.send(
    "service_2hv65vg",
  "template_alklcqc",
  formdata,
  "B6J6Jc4ejA1Nzac-N"  
    
)
.then((response)=>{
  toast.success("Message sent succesfully")
  setFormdata({name:"", email:"", message:""});  
})
.catch((error)=>{
    console.log("Failed...",error);
    toast.error("Failed to send message.Please try again later");
})
.finally(()=>{
    setIsSending(false);
})
}
}
  return (
    <div className="p-4 lg:w-3/4" id="contact">
      <Toaster/>
      <h2 className="py-8 text-center font-semibold text-4xl
      tracking-tighter">Let's Connect </h2>
      <motion.form 
      initial={{opacity:0,y:-20}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:1}}
      onSubmit={handleSubmit}
      >
        <div className="mb-4 flex space-x-4">
            <div className="lg:w-1/2">
            <input type="text"
            id="name"
            name="name"
            value={formdata.name}
            placeholder="Name"
            onChange={handleChange} 
            className="mb-8 w-full appearance-none rounded-full border 
            border-stone-50/30 bg-transparent px-2 py-3 text-sm focus:border-stone-400
            focus:outline-none"/>
        {error.name && (
            <motion.p 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            
            className="text-sm text-rose-800">{error.name}</motion.p>
        )}
            
            </div>
            <div className="lg:w-1/2">
            <input type="email"
            id="email"
            name="email"
            value={formdata.email}
            placeholder="Email"
            onChange={handleChange} 
            className="mb-8 w-full appearance-none rounded-full border 
            border-stone-50/30 bg-transparent px-2 py-3 text-sm focus:border-stone-400
            focus:outline-none"/>
        {error.email && (
            <motion.p 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            
            className="text-sm text-rose-800">{error.email}</motion.p>
        )}
            
            </div>
        </div>
        <div className="mb-4">
            <textarea
            id="message"
            name="message"
            value={formdata.message}
            placeholder="Message"
            onChange={handleChange} 
            className="mb-8 w-full appearance-none rounded-2xl border 
            border-stone-50/30 bg-transparent px-2 py-3 text-sm focus:border-stone-400
            focus:outline-none" rows={6}/>
        {error.message && (
            <motion.p 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            
            className="text-sm text-rose-800">{error.message}</motion.p>
        )}
            
            </div>
            <button type="submit"  className={`mb-8 w-full rounded border border-stone-50/30
                bg-stone-200 px-4 py-2 text-sm font-semibold text-stone-900
                hover:bg-stone-300 ${isSending ? "cursor-not-allowed opacity-50":""} `}
                disabled={isSending}>
                    <div className="flex items-center justify-center gap-2">
                        {isSending ? "Sending...":"Send"}
                        <FiSend /> 
                    </div>
                </button>
      </motion.form>
    </div>
  )
}

export default ContactForm
