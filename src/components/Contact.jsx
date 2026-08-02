import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
        
        {/* Left Column */}
        <div className="flex flex-col">
          <div className="text-xs font-mono tracking-widest text-gray-500 uppercase mb-8">
            05 / START A PROJECT
          </div>
          <h2 className="text-[10vw] lg:text-[6vw] font-bold leading-none tracking-tighter mb-16 text-white">
            LET'S TALK
          </h2>
          
          <div className="flex flex-col items-start gap-4">
            {[
              { name: 'E-MAIL', url: 'mailto:v.ajaychandra224199644@gmail.com' }, 
              { name: 'GITHUB', url: 'https://github.com/V-Ajay-Chandra-24' }, 
              { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/ajay-chandra-vaddepally-402517325/' }
            ].map((link) => (
              <a 
                key={link.name}
                href={link.url}
                target={link.name !== 'E-MAIL' ? "_blank" : undefined}
                rel={link.name !== 'E-MAIL' ? "noopener noreferrer" : undefined}
                className="text-[8vw] lg:text-[5vw] font-bold leading-none tracking-tighter text-white transition-all duration-300 hover:text-transparent"
                style={{ WebkitTextStroke: '2px white' }}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="flex flex-col justify-end lg:pl-24">
          <form className="w-full max-w-xl space-y-12">
            <div className="relative">
              <input 
                type="text" 
                id="name"
                placeholder="Your Name" 
                className="w-full bg-transparent border-b border-[#333] py-4 text-white text-lg focus:outline-none focus:border-white transition-colors placeholder-gray-600 peer"
              />
            </div>
            
            <div className="relative">
              <input 
                type="email" 
                id="email"
                placeholder="Your Email" 
                className="w-full bg-transparent border-b border-[#333] py-4 text-white text-lg focus:outline-none focus:border-white transition-colors placeholder-gray-600 peer"
              />
            </div>
            
            <div className="relative">
              <textarea 
                id="message"
                placeholder="Tell me about your project" 
                rows={4}
                className="w-full bg-transparent border-b border-[#333] py-4 text-white text-lg focus:outline-none focus:border-white transition-colors placeholder-gray-600 resize-none peer"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-white text-black font-bold tracking-widest uppercase py-6 px-8 flex items-center justify-between hover:bg-gray-200 transition-colors"
            >
              <span>SEND MESSAGE</span>
              <span>→</span>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
