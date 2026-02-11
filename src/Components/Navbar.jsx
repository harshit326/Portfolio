import React, { useState } from 'react'
import gemini from '../../assets/gemini.png'
import { NAVIGATION_LINKS } from '../../constants';
import { FaTimes } from 'react-icons/fa';
import { FaBars } from 'react-icons/fa6';



const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen]=useState(false);
    const toggleMobileMenu=()=>{
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }
const handleScroll=(event, href)=>{
    event.preventDefault();
    const targetElement=document.getElementById(href);
    if(targetElement){
        const offsetTop=targetElement.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior:"smooth"
        })
    }
    setIsMobileMenuOpen(false);
}

  return (
    <nav className='fixed top-4 z-50 flex w-full flex-col justify-center items-center'>
        <div className="flex w-full items-center justify-between overflow-y-hidden
        p-4 backdrop-blur-lg lg:m-2 lg:w-[50 rem] lg:rounded-full lg:shadow-lg">
            <img src={gemini} alt="logo" width={100} height={100} />
            <div className="hidden space-x-6 lg:flex">
                {NAVIGATION_LINKS.map((link,index)=>
                <a key={index} href={`#${link.href}`} className=
                {`text-sm ${index !==0 ? "borde-l-2 border-neutral-300/20 pl-2"
                    :""
                } hover:opacity-50`} onClick={(e) => handleScroll(e,link.href)}>
                    {link.label}
                </a>
                
                )}

                
            </div>
            <div className="lg:hidden">
                <button onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <FaTimes/>: <FaBars />}
                </button>
            </div>
        </div>
{isMobileMenuOpen &&(
    <div className="w-full backdrop-blur-lg lg:hidden">
        {NAVIGATION_LINKS.map((link, index) =>(
            <a key={index} href={`#${link.href}`} className='block p-4 
            uppercase tracking-tighter' onClick={(e)=> handleScroll(e, link.href)}>
                {link.label}
            </a>
        ))}
    </div>
)}

    </nav>
      
    
  )
}


export default Navbar
