// src/components/CareerHighlightSection.jsx
import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const stats = [
  { label: 'Average Salary Hike', value: 128, suffix: '%' },
  { label: 'Learners Placed', value: 150000, suffix: '+', isComma: true },
  { label: 'Alumni in MAANG & Unicorns', value: 1400, suffix: '+' },
  { label: 'Highest CTC', value: 1, suffix: ' Cr+' },
];

const CareerHighlightSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <div className="bg-black text-white py-20 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-center text-4xl md:text-6xl font-extrabold mb-12 leading-tight">
        9 years of transforming <br className="hidden md:block" /> tech careers
      </h2>

      {/* Stats Grid */}
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="text-center border border-gray-700 rounded-lg p-6 transition hover:scale-105 hover:border-white duration-300"
          >
            <div className="text-3xl md:text-4xl font-bold text-[#00ffcc] mb-2">
              {inView ? (
                <CountUp
                  start={0}
                  end={stat.value}
                  duration={2}
                  separator={stat.isComma ? ',' : ''}
                  suffix={stat.suffix}
                />
              ) : (
                `0${stat.suffix}`
              )}
            </div>
            <div className="text-gray-300 text-base md:text-lg">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerHighlightSection;
