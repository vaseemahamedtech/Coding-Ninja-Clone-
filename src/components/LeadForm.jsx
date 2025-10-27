import React from 'react'

const LeadForm = () => {
  return (
   <div className="bg-white border-black border-5 rounded-3xl shadow-lg p-6 mt-10 md:w-1/2">
      <h3 className="text-xl font-bold mb-4">Let's find the right course for you</h3>

      <fieldset className="mb-4">
        <legend className="text-sm font-medium mb-2">Experience</legend>
        <div className="space-y-2">
          {[
            "Working Professional - Technical Roles",
            "Working Professional - Non Technical",
            "College Student - Final Year",
            "College Student - 1st to Pre-final Year",
            "Others"
          ].map((label, idx) => (
            <label key={idx} className="block">
              <input type="radio" name="experience" className="mr-2" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

       <select className="w-full border p-2 mb-4 rounded">
        <option>Select your topic of interest</option>
        <option>Frontend Development</option>
        <option>Data Structures</option>
        <option>Machine Learning</option>
      </select>

      <input type="text" placeholder="Enter name" className="w-full border p-2 mb-4 rounded" />
      <input type="tel" placeholder="Enter phone number" className="w-full border p-2 mb-4 rounded" />
      <input type="email" placeholder="Enter email" className="w-full border p-2 mb-4 rounded" />
      <button className='bg-orange-400 w-full text-white text-xl p-2 mb-4 rounded-2xl hover:bg-amber-600 '><b>Find Your Course</b></button>
    </div>

  )
}

export default LeadForm