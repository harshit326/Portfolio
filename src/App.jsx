import React from 'react'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import Projects from './Components/Projects'
import Bio from './Components/Bio'
import Skills from './Components/Skills'
import WorkExperience from './Components/WorkExperience'
import Education from './Components/Education'
import ContactForm from './Components/ContactForm'
import Footer from './Components/Footer'
import logo1 from '../assets/logo1.jpg'

const App = () => {
  return (
    <div className="relative min-h-screen bg-black text-white">
  <div className="absolute inset-0  bg-no-repeat bg-center bg-contain opacity-10 mix-blend-lighten"></div>

  <div className="relative z-10">
    

    <div className='relative h-full antialiased overflow-y-auto'>
      <img className="absolute fixed w-full h-full bg-img"  />
            <div className="relative z-10 flex flex-col items-center p-4 space-y-8
      container mx-auto">

        <Hero/>
        <Navbar/>
        <Projects/>
        <Bio/>
        <Skills/>
        <WorkExperience/>
        <Education/>
        <ContactForm/>
        <Footer/>
      </div>
      
    </div>
    </div>
    </div>
  )
}

export default App
