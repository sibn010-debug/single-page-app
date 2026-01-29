import React from 'react'
import Gallery from '../ui/Gallery'
import Steps from '../ui/Steps'
import ServicePricing from '../ui/Service-pricing'
import TestiServices from '../ui/testi-services'
import CtaServices from '../ui/Cta-Services'

function Services() {
  return (
    <div>
      <Gallery/>
      <Steps/>
      <ServicePricing/>
      <TestiServices/>
      <CtaServices/>
    </div>
  )
}

export default Services
