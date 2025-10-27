import React from 'react'
import Photo from '../assets/iitphoto.webp'
import Iconp from '../assets/iconsp.png'
import Ficon from '../assets/ficon.png'
import Aicon from '../assets/aicon.png'
import Cicon from '../assets/cicon.jpg'
import Aiicon from '../assets/aiicon.webp'


const Offers = () => {
  return (
    <div className=''>
      <h2 className="text-8xl font-bold text-gray-200 text-center mt-20 mb-12">OUR OFFERINGS</h2>

      {/* Job BootCamp */}
     <div className='h-120 pl-36 pr-45'>
      <h1 className='text-xl pt-10 pb-10 pl-7'><b>Job Bootcamp</b></h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-5">
        {/* Full Stack Card */}
        <div className="rounded-xl  shadow-md  items-start gap-4">
          <div className='bg-blue-50 rounded-t-xl p-5 flex items-center justify-start'>
            <img src={Ficon} alt="Photo" className="w-12 h-12" />
            <h3 className="text-lg font-bold ml-5">Full Stack Web Development with GenAI</h3>
          </div>
          <div className='bg-white p-5 rounded-b-xl flex justify-center items-center'>
            <p className="text-sm text-gray-600 ">140+ Hrs of content · 600+ Problems · 10k+ Learners</p>
          </div>
        </div>

        {/* Data Analytics Card */}
        <div className="rounded-xl  shadow-md  items-start gap-4">
          <div className='bg-blue-50 rounded-t-xl p-5 flex items-center justify-start'>
            <img src={Aiicon} alt="Photo" className="w-12 h-12" />
            <h3 className="text-lg font-bold ml-5">Data Analysis with GenAI</h3>
          </div>
          <div className='bg-white p-5 rounded-b-xl flex justify-center items-center'>
            <p className="text-sm text-gray-600 ">140+ Hrs of content · 600+ Problems · 10k+ Learners</p>
          </div>
        </div>

         {/*Data Scince*/}
         <div className="rounded-xl  shadow-md  items-start gap-4">
          <div className='bg-blue-50 rounded-t-xl p-5 flex items-center justify-start'>
            <img src={Aicon} alt="Photo" className="w-12 h-12" />
            <h3 className="text-lg font-bold ml-5">Data Science with AI</h3>
          </div>
          <div className='bg-white p-5 rounded-b-xl flex justify-center items-center'>
            <p className="text-sm text-gray-600 ">140+ Hrs of content · 600+ Problems · 10k+ Learners</p>
          </div>
        </div>

         {/* Cyber Security */}
         <div className="rounded-xl  shadow-md  items-start gap-4">
          <div className='bg-blue-50 rounded-t-xl p-5 flex items-center justify-start'>
            <img src={Cicon} alt="Photo" className="w-12 h-12" />
            <h3 className="text-lg font-bold ml-5">Cyber Security </h3>
          </div>
          <div className='bg-white p-5 rounded-b-xl flex justify-center items-center'>
            <p className="text-sm text-gray-600 ">140+ Hrs of content · 600+ Problems · 10k+ Learners</p>
          </div>
        </div>

      </div>
     </div>

      {/* IIT Certificate*/}
     <div className='bg-[#f8f3df] w-[100%]'>
     <div className='pl-36 pr-45 pb-25'>
       <h1 className='text-xl pt-20 pb-10 pl-7'><b>IIT Certificate</b></h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pl-5  ">
        {/* Full Stack Card */}
        <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b> Certification in Data Analytics with GenAI</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>

         {/*Data Scince*/}

         <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b> Certification in Data Science with GenAI</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>


         {/* Cyber Security */}

         <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b>PG Certification in FullStack</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>

        {/*  */}

        <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b> Certification in Ai Engineer</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>

        {/*  */}

        <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b> Certification in Cyber Security</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>

        {/* */}

        <div className='rounded-xl border-2 bg-white flex flex-col justify-center items-center gap-1'>
          <div className='p-3'>
            <img className='h-50  rounded-xl ' src={Photo}/>
          </div>
            <h1><b> Certification in Project Management</b></h1>
            <button className='bg-[#f8f3df] h-10 w-50 rounded mt-5 mb-7'>E&ICT IIT Guwahati</button>
            <hr style={{ border: '1px solid #f8f3df ', width: '90%', margin:'0 0 30px 0' }} />
            <div className='flex justify-center items-center gap-15 pb-5 '>
              <img src={Iconp}/>
              <p>6 Months</p>
            </div>
        </div>
         

      </div>
     </div>
     </div>  



         

    </div>
  )
}

export default Offers