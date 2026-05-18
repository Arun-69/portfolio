import React from 'react'
import Hero from '../components/sections/Hero.jsx'
import Skills from '../components/sections/Skills.jsx'
import Experience from '../components/sections/Experience.jsx'
import Education from '../components/sections/Education.jsx'
import Contact from '../components/sections/Contact.jsx'
import Footer from '../components/layout/Footer.jsx'

const HomePage = () => {
  return (
    <main>
      <Hero />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}

export default HomePage
