import React from 'react'
import logo from '../assets/logo.png'
import { useState } from "react";


const Header = () => {

   const [showDropdown, setShowDropdown] = useState(false);
   const [showResources, setShowResources] = useState(false);
   const [showBootcamp, setShowBootcamp] = useState(false);


  return (
    <div className="bg-white shadow-md fixed h-20 w-[100%] flex justify-around items-center">
       <div className='flex items-center text-lg ml-20'>
         <img className='h-10' src={logo} alt='logo'/>
         <h1><b>coding</b>ninjas</h1>
       </div>
       <div className='flex justify-between items-center w-[30%] text-lg mr-20'>
          {/* Job Bootcamp Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="hover:text-orange-600">Job Bootcamp ▾</button>

            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-md z-10">
                <h1 to="/bootcamp/frontend" className="block px-4 py-2 hover:bg-orange-100">FullStack Bootcamp</h1>
                <h1 to="/bootcamp/backend" className="block px-4 py-2 hover:bg-orange-100">Data Science Bootcamp</h1>
                <h1 to="/bootcamp/dsa" className="block px-4 py-2 hover:bg-orange-100">DSA Mastery</h1>
                <h1 to="/bootcamp/dsa" className="block px-4 py-2 hover:bg-orange-100">Ai Engineer</h1>
              </div>
            )}
          </div>

         {/* IIT Certifications Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowResources(true)}
            onMouseLeave={() => setShowResources(false)}
          >
            <button className="hover:text-orange-600">IIT Certifications ▾</button>
            {showResources && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-md z-10">
                <h1 to="/resources/blogs" className="block px-4 py-2 hover:bg-orange-100">Blogs</h1>
                <h1 to="/resources/tutorials" className="block px-4 py-2 hover:bg-orange-100">Tutorials</h1>
                <h1 to="/resources/interview-questions" className="block px-4 py-2 hover:bg-orange-100">Interview Prep</h1>
              </div>
            )}
          </div>

         {/* New Launches Bootcamp Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowBootcamp(true)}
            onMouseLeave={() => setShowBootcamp(false)}
          >
            <button className="hover:text-orange-600">New Launches  ▾</button>
            {showBootcamp && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-md z-10">
                <h1 to="/bootcamp/frontend" className="block px-4 py-2 hover:bg-orange-100">Frontend Bootcamp</h1>
                <h1 to="/bootcamp/backend" className="block px-4 py-2 hover:bg-orange-100">Backend Bootcamp</h1>
                <h1 to="/bootcamp/dsa" className="block px-4 py-2 hover:bg-orange-100">DSA Mastery</h1>
              </div>
            )}
          </div>

       </div>
       <button className='border-orange-400 rounded bg-orange-400 h-10 w-20 text-white mr-20'>Log In</button>
    </div>
  )
}

export default Header