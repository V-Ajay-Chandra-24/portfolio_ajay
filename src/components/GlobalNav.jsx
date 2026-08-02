import React, { useState, useEffect } from 'react';

const GlobalNav = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full p-4 md:p-8 flex justify-between items-center z-50 pointer-events-none mix-blend-difference">
        <div className="font-bold text-xs tracking-widest uppercase text-white pointer-events-auto">
          VADDEPALLY AJAY CHANDRA
        </div>
        <nav className="hidden md:flex gap-8 text-xs font-bold tracking-widest pointer-events-auto text-white">
          <a href="#about" className="hover:text-gray-400 transition-colors">ABOUT</a>
          <a href="#work" className="hover:text-gray-400 transition-colors">FEATURED WORK</a>
          <a href="#contact" className="hover:text-gray-400 transition-colors">CONTACT</a>
        </nav>
      </header>

      {/* Bottom Footer (Fixed) */}
      <footer className="fixed bottom-0 left-0 w-full p-4 md:p-8 flex justify-end items-center z-50 pointer-events-none">
        <div className="font-mono text-xs text-gray-500 pointer-events-auto uppercase tracking-wider">
          LOCAL TIME {time}
        </div>
      </footer>
    </>
  );
};

export default GlobalNav;
