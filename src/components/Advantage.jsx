import React from 'react'
import logo from '../assets/logo.png'
import Certificate from '../assets/Certificate.webp'

const Advantage = () => {
  return (
    <div className=' flex flex-col  items-center pt-10 '>
        <h1 className='text-[#00ffcc] font-bold text-3xl'>The Coding Ninjas advantage</h1>
        <div className='border-2 h-90 w-[70%] rounded-2xl mt-10 flex'>
            <div className='p-20 font-bold'>
                <h1 className=''>Structured + problem solving based</h1>
                <h1 className='pt-10'>Fastest 1:1 doubt support</h1>
                <h1 className='pt-10'>Integrated prep platform</h1>
                <h1 className='pt-10'>Profiles highlighted on Naukri</h1>
            </div>
            <div className=' flex items-center flex-col ml-20 '>
                <img className='h-10 mt-5 font-bold ' src={logo}/>
                <h1 className= 'pt-5'>✅</h1>
                <h1 className='pt-10'>✅</h1>
                <h1 className='pt-10'>✅</h1>
                <h1 className='pt-10'>✅</h1>     
            </div>
            <div className='flex items-center flex-col ml-20 '>
                <h1 className= 'mt-7 font-bold'>Free Resources</h1>
                <h1 className= 'pt-7'>❎</h1>
                <h1 className='pt-10'>❎</h1>
                <h1 className='pt-10'>❎</h1>
                <h1 className='pt-10'>❎</h1>
            </div>
            <div className='flex items-center flex-col ml-20 '>
                <h1 className= 'mt-7 font-bold'>Other Resources</h1>
                <h1 className= 'mt-7'>✅</h1>
                <h1 className='pt-10'>❎</h1>
                <h1 className='pt-10'>❎</h1>
                <h1 className='pt-10'>❎</h1>
            </div>
        </div>
         <div className='border-2 h-90 w-[70%] rounded-2xl mt-10 flex justify-around items-center'>
           <div>
            <img className='h-70 rounded-2xl ' src={Certificate}/>
           </div>
           <div className='font-bold text-2xl'>
            <p>We are an approved training partner of NSDC <br/> under their scheme for market led fee-based<br/> services</p>
           </div>

         </div>
         <button className='bg-orange-400 text-white mt-5 h-10 w-50 rounded-xl text-xl'>Expole Offers</button>
    </div>
  )
}

export default Advantage