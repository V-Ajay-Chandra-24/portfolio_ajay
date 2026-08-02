import React, { useState, useEffect } from 'react';
import GlobalNav from './components/GlobalNav';
import Hero from './components/Hero';
import About from './components/About';
import Toolkit from './components/Toolkit';
import FeaturedWork from './components/FeaturedWork';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen relative font-sans">
      <GlobalNav />
      
      <main className="py-24 space-y-32">
        <div className="px-4 md:px-12"><Hero /></div>
        <About />
        <div className="px-4 md:px-12"><Toolkit /></div>
        <div className="px-4 md:px-12"><FeaturedWork /></div>
        <div className="px-4 md:px-12"><Contact /></div>
      </main>
    </div>
  );
}

export default App;
