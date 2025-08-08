import React from 'react'
import HeroSection from '../components/sections/HeroSection'
import WineCollection from '../components/sections/WineCollection'
import ProcessSection from '../components/sections/ProcessSection'
import ReserveSection from '../components/sections/ReserveSection'

const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <WineCollection />
      <ProcessSection />
      <ReserveSection />
    </>
  )
}

export default HomePage