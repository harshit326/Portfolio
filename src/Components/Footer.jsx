import React from 'react'
import gemini from '../../assets/gemini.png'
import { SOCIAL_MEDIA_LINKS } from '../../constants'
import { motion } from 'framer-motion'



const Footer = () => {
  return (
    <div className='mb-8 mt-8'>
<div className="flex items-center justify-center w-full">
    <motion.img 
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:0.5}}
    
    src={gemini} width={200} height={200} className='my-20'/>
    </div>      
    <div className="flex items-center justify-center gap-8">
      {SOCIAL_MEDIA_LINKS.map((link,index)=>(
        <motion.a 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.5, delay:index * 0.2}}

        key={index} href={link.href} target='_blank' 
        rel='noopener noreferrer'>
          {link.icon}
        </motion.a>
      ))}
    </div>
<div className="mt-8 text-center text-sm tracking-wide text-gray-400">
  &copy;compileTab. All rights reserved.
</div>

    </div>
  )
}

export default Footer
