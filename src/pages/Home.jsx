import React from 'react'
import HeroSection from '../ui/hero-section'
import Blog from '../ui/blog'
import CTA from '../ui/CTA'
import Testimonials from '../ui/testimonials'

function Home() {
  return (
    <div>
      <HeroSection/>
      <Blog/>
       <Testimonials/>
      <CTA/>
     
    </div>
  )
}

export default Home
