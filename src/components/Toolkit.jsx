import React from 'react';
import { Layout, Server, Code2, Cpu, FileCode, Palette, Database, Zap, Terminal, Coffee, Binary, Link, Bot, Container, GitBranch, Monitor } from 'lucide-react';

const Toolkit = () => {
  const quadrants = [
    {
      title: "FRONTEND & UI",
      icon: <Layout className="w-4 h-4 mr-2" />,
      items: [
        { name: "React.js", itemIcon: <Code2 className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Next.js", itemIcon: <Layout className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "HTML5/CSS3", itemIcon: <FileCode className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Tailwind CSS", itemIcon: <Palette className="w-3.5 h-3.5 mr-4 opacity-70" /> }
      ]
    },
    {
      title: "BACKEND & DATA",
      icon: <Server className="w-4 h-4 mr-2" />,
      items: [
        { name: "Node.js", itemIcon: <Server className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Express.js", itemIcon: <Zap className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Fast API", itemIcon: <Zap className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "MongoDB", itemIcon: <Database className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "PostgreSQL", itemIcon: <Database className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "MySQL", itemIcon: <Database className="w-3.5 h-3.5 mr-4 opacity-70" /> }
      ]
    },
    {
      title: "LANGUAGES",
      icon: <Code2 className="w-4 h-4 mr-2" />,
      items: [
        { name: "C++", itemIcon: <Binary className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Python", itemIcon: <Terminal className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "JavaScript", itemIcon: <FileCode className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Java", itemIcon: <Coffee className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "C", itemIcon: <Binary className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Bash", itemIcon: <Terminal className="w-3.5 h-3.5 mr-4 opacity-70" /> }
      ]
    },
    {
      title: "AI & TOOLS",
      icon: <Cpu className="w-4 h-4 mr-2" />,
      items: [
        { name: "LangChain", itemIcon: <Link className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Crew AI", itemIcon: <Bot className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Docker", itemIcon: <Container className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Git/GitHub", itemIcon: <GitBranch className="w-3.5 h-3.5 mr-4 opacity-70" /> },
        { name: "Linux/Unix", itemIcon: <Monitor className="w-3.5 h-3.5 mr-4 opacity-70" /> }
      ]
    }
  ];

  return (
    <section id="toolkit" className="relative py-24 flex flex-col md:flex-row gap-8 md:gap-24">
      {/* Left Sidebar */}
      <div className="md:w-32 flex-shrink-0">
        <div className="text-xs font-mono tracking-widest text-gray-500 uppercase sticky top-32">
          03 / TOOLKIT
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#333]">
          {quadrants.map((quad, idx) => (
            <div 
              key={idx} 
              className={`p-8 md:p-12 border-[#333] transition-colors duration-300 hover:bg-[#111] ${idx % 2 === 0 ? 'md:border-r' : ''} ${idx < 2 ? 'border-b' : ''}`}
            >
              <h3 className="text-white font-bold text-lg mb-8 flex items-center uppercase tracking-widest">
                {quad.icon} {quad.title}
              </h3>
              <ul className="space-y-4">
                {quad.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-gray-400 font-mono text-sm flex items-center">
                    {item.itemIcon}
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Toolkit;
