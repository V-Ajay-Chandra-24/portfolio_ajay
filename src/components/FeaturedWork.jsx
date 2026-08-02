import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    num: "(01)",
    title: "TRAVELOBE",
    detail: "AI-driven travel planning application generating personalized itineraries using React, Firebase, MongoDB, Node.js, and LLMs",
    link: "https://github.com/V-Ajay-Chandra-24/TravelobeSem2"
  },
  {
    num: "(02)",
    title: "ESCOUT",
    detail: "Full-stack esports platform with real-time bidirectional communication using React, Node.js, Socket.IO, and MongoDB",
    link: "https://escout-scouting.vercel.app/"
  },
  {
    num: "(03)",
    title: "LEGALEASE",
    detail: "Multi-agent AI platform to parse and simplify complex banking and legal jargon using Python, Crew AI, LangChain, and OpenAI",
    link: "https://document-analyzer-final.onrender.com/"
  }
];

const FeaturedWork = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="work" className="relative py-24 flex flex-col md:flex-row gap-8 md:gap-24">
      {/* Left Sidebar */}
      <div className="md:w-32 flex-shrink-0">
        <div className="text-xs font-mono tracking-widest text-gray-500 uppercase sticky top-32">
          04 / FEATURED
        </div>
      </div>

      {/* Project List */}
      <div className="flex-1">
        <div className="border-t border-[#333]">
          {projects.map((project, idx) => (
            <a 
              key={idx}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative border-b border-[#333] py-12 md:py-20 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-colors hover:bg-white hover:text-black"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-start md:items-center gap-6 md:gap-16">
                <span className="font-mono text-gray-500 group-hover:text-gray-400 mt-2 md:mt-0 text-sm">
                  {project.num}
                </span>
                <h2 className="text-[8vw] md:text-[6vw] font-bold leading-none tracking-tighter">
                  {project.title}
                </h2>
              </div>
              
              <div className="mt-8 md:mt-0 mr-8 flex items-center justify-between w-full md:w-auto">
                {/* Hover Detail Card - visible on right side */}
                <div className="md:absolute right-32 top-1/2 md:-translate-y-1/2 w-64 p-4 bg-[#111] border border-[#333] text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden md:block z-10">
                  {project.detail}
                </div>
                
                {/* Mobile version of detail */}
                <p className="text-sm text-gray-600 block md:hidden max-w-xs group-hover:text-gray-800">
                  {project.detail}
                </p>

                <ArrowUpRight className="w-10 h-10 md:w-16 md:h-16 flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-2 group-hover:-translate-y-2 duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
