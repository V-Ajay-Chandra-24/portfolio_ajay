import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center relative pt-20">
      <div className="flex flex-col relative z-10 w-full">
        {/* Line 1 */}
        <h1 className="text-[12vw] md:text-[14vw] font-bold leading-[0.8] text-white tracking-tighter">
          AJAY
        </h1>
        {/* Line 2 - Overlapping */}
        <h2 className="text-[12vw] md:text-[14vw] font-bold leading-[0.8] tracking-tighter -mt-[2vw]" style={{ color: 'lab(48.496% 0 0)' }}>
          CHANDRA
        </h2>
        {/* Line 3 */}
        <h3 className="text-[6vw] md:text-[8vw] font-bold leading-none tracking-tighter mt-4" style={{ color: 'lab(66.128% -.0000298023 .0000119209)' }}>
          SOFTWARE ENGINEER
        </h3>
      </div>

      <div className="flex justify-end mt-16 md:mt-24">
        <div className="w-full md:w-[400px] text-right">
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 font-medium">
            Designing scalable backend architecture and AI-driven applications. Focusing on multi-agent systems, full-stack development, and competitive programming.
          </p>
          <a href="#work" className="inline-flex items-center text-xs font-bold tracking-widest text-white hover:text-gray-400 transition-colors uppercase pb-1 border-b border-white hover:border-gray-400">
            PROJECT LOGS <span className="ml-2">↘</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
