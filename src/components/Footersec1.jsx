import React from 'react'
import logo from '../assets/logo.png'

const Footersec1 = () => {
  return (
    <div className='bg-[#43302A] text-neutral-300 mt-5'>
        <div className='pl-50 pr-50 pt-20 flex justify-between'>
           <div>
             <div className=' flex justify-start items-center'>
              <img className='h-10 rounded-4xl' src={logo}/>
              <h1 className='text-white'><b>coding</b>ninjas</h1>
             </div>
             <div className='p-10 '>
              <h1 className='font-bold'>Contact us</h1>
              <p className='hover:text-white'>1800-123-3598</p>
              <p className='hover:text-white'>contact@codingninjas.com</p>
             </div>
           </div>

           <div className=''>
            <h1 className='mb-5 font-bold text-white'>Coding Ninjas</h1>
            <p className='hover:text-white'>Careers</p>
            <p className='hover:text-white'>Privacy policy</p>
            <p className='hover:text-white'>Terms & conditions</p>
            <p className='hover:text-white'>Pricing & refund policy</p>
            <p className='hover:text-white'>Bug bounty</p>
            </div>

            <div className=''>
            <h1 className='mb-5 font-bold text-white'>Products</h1>
            <p className='hover:text-white'>Job Bootcamp</p>
            <p className='hover:text-white'>code 360</p>
            <p className='hover:text-white'>Professional Certificate</p>
            <p className='hover:text-white'>Student Certificate</p>
            </div>

            <div className=''>
            <h1 className='mb-5 font-bold text-white'>Community</h1>
            <p className='hover:text-white'>10x club</p>
            <p className='hover:text-white'>Student Chapters</p>
            <p className='hover:text-white'>Hire from us</p>
            </div>
        </div>

        <hr style={{ width: '76%', margin:'0 0 0 12%', }}/>

       <div className='pl-50 pr-50 flex justify-between mt-10 pb-10'>
        <div>
          <p>Copyright Suhail khan</p>
        </div>
        <div>
          <h1>Social Media</h1>
        </div>
       </div>

       <div className='bg-black '>
        <h1 className="text-9xl font-bold text-neutral-500 text-center pt-20 pb-20 hover:cursor-pointer hover:text-white">Coding Ninjas</h1>
       </div>


    </div>
  )
}

export default Footersec1