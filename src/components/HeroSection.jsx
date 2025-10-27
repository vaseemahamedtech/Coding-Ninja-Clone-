import React from 'react'

const HeroSection = () => {
  return (
    <div className="bg-black text-white px-6 py-30  md:w-1/2">
      <p className="text-white font-semibold mb-2">Restricted by opportunities?</p>
      <h2 className="text-4xl text-orange-400 font-bold leading-tight mb-10 mt-5">
        Get the tech career you deserve. <br /> Faster.
      </h2>
      <ul className="space-y-4 text-lg">
        <li className="flex items-start gap-2">
          ✅ <span>128% average hike via our placement cell</span>
        </li>
        <li className="flex items-start gap-2">
          ✅ <span>1.5 Lac+ learners cracked top tech companies</span>
        </li>
        <li className="flex items-start gap-2">
          ✅ <span>1,400+ alumni in MAANG & 103 unicorn startups</span>
        </li>
      </ul>
    </div>

  )
}

export default HeroSection