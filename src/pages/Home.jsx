import React from 'react'
import HeroSection from '../components/HeroSection'
import LeadForm from '../components/LeadForm'


const Home = () => {
  return (
    <div className='flex pt-20 bg-black h-[100vh] pl-36 pr-45'>
        <HeroSection/>
        <LeadForm/>
    </div>
  )
}

export default Home