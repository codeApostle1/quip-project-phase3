import React from 'react'
import NavBar from '../components/NavBar.jsx'
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import Footer from '../components/Footer.jsx'

const Home = () => {
  return (
     <>
      <NavBar></NavBar>
      <Hero />
      <Features/>
      <Footer />
    </>
  )
}

export default Home