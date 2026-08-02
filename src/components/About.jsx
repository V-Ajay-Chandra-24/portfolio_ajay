import React from 'react';
import { Database, Terminal, GitBranch, Server, Bot, Code2 } from 'lucide-react';

const BackgroundLogos = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.05] text-black">
      <Code2 className="absolute top-10 left-10 w-[20vw] h-[20vw] rotate-12" />
      <Terminal className="absolute top-40 right-20 w-[15vw] h-[15vw] -rotate-12" />
      <Database className="absolute bottom-20 left-1/4 w-[18vw] h-[18vw] rotate-6" />
      <GitBranch className="absolute top-1/2 left-20 w-[12vw] h-[12vw] -rotate-6" />
      <Server className="absolute top-1/4 right-1/3 w-[25vw] h-[25vw] rotate-45" />
      <Bot className="absolute bottom-10 right-10 w-[16vw] h-[16vw] -rotate-45" />
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="relative min-h-screen py-24 px-4 md:px-12 flex items-center bg-white text-black">
      <BackgroundLogos />
      
      <div className="relative z-10 w-full flex flex-col md:flex-row gap-8 md:gap-24">
        {/* Left Sidebar */}
        <div className="md:w-32 flex-shrink-0">
          <div className="text-xs font-mono tracking-widest text-gray-500 uppercase sticky top-32">
            02 / ABOUT
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-4xl">
          <h2 className="text-[12vw] md:text-[10vw] font-bold leading-[0.85] tracking-tighter mb-12">
            <span className="block text-black">HI</span>
            <span className="block text-gray-400">THERE</span>
          </h2>

          <div className="space-y-8 text-lg md:text-2xl text-gray-800 font-medium leading-relaxed max-w-3xl">
            <p>
              I'm a B.Tech Information Technology student at IIIT Lucknow, building systems at the intersection of web development and Artificial Intelligence.
            </p>
            <p>
              I have a strong foundation in Data Structures and Algorithms, and I actively compete on platforms like Codeforces, where I hold a Specialist rating.
            </p>
            <p>
              I enjoy working across the stack using tools like React.js, Node.js, Python, and C++. Whether it is engineering multi-agent AI systems with CrewAI or architecting real-time communication engines, I care about performance, scalability, and solving complex problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
