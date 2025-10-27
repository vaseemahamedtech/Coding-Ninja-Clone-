import React from 'react';
import { FaChalkboardTeacher, FaLaptopCode, FaGraduationCap, FaUserShield } from 'react-icons/fa';

const features = [
  {
    icon: <FaChalkboardTeacher size={40} className="text-[#00ffcc]" />,
    title: 'Expert Mentors',
    description: 'Learn from industry professionals and experienced instructors who guide you at every step.',
  },
  {
    icon: <FaLaptopCode size={40} className="text-[#00ffcc]" />,
    title: 'Hands-on Projects',
    description: 'Build real-world projects to sharpen your skills and gain practical experience.',
  },
  {
    icon: <FaGraduationCap size={40} className="text-[#00ffcc]" />,
    title: 'Career-Focused Curriculum',
    description: 'Courses designed to help you land your dream job in tech with the latest tools and technologies.',
  },
  {
    icon: <FaUserShield size={40} className="text-[#00ffcc]" />,
    title: 'Placement Support',
    description: 'Dedicated placement assistance including mock interviews, resume reviews, and job referrals.',
  },
];

const WhyUsSection = () => {
  return (
    <section className="py-20 bg-black text-white px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4">Why Choose Us?</h2>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          We provide the best learning experience and career support to help you succeed in the tech industry.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-[#00ffcc] transition-shadow duration-300 cursor-pointer"
          >
            <div className="mb-6">{feature.icon}</div>
            <h3 className="text-2xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUsSection;
