import React, { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0d0d11]/85 backdrop-blur-xl text-white border-b border-amber-500/10 antialiased selection:bg-amber-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Identity */}
          <a href="#" className="flex items-center gap-3.5 group focus:outline-none">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/5 group-hover:scale-[1.03] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg tracking-[-0.03em] uppercase bg-clip-text bg-gradient-to-r from-white via-white to-slate-300 group-hover:text-amber-400 transition-colors duration-300">
                Ghana Lion Force
              </span>
              <span className="text-[9px] uppercase font-black tracking-[0.28em] text-amber-500 mt-0.5 leading-none">
                Security Ltd
              </span>
            </div>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 text-[11px] uppercase font-black tracking-[0.15em]">
            {['about us', 'services', 'why-us', 'faq'].map((link) => (
              <a 
                key={link}
                href={`#${link}`} 
                className="text-slate-400 hover:text-white transition-colors duration-200 relative py-2 group"
              >
                {link.replace('-', ' ')}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-500 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* Call To Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#request-deployment" 
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black px-5 py-3 rounded-xl text-[10px] uppercase font-black tracking-wider transition-all duration-300 shadow-md shadow-amber-500/5 active:scale-[0.98]"
            >
              Request Deployment
            </a>
          </div>

          {/* Animated Hamburger Trigger Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white focus:outline-none transition-all duration-300 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <div className="w-5 h-5 relative flex items-center justify-center">
                {/* Top Bar */}
                <span className={`absolute h-[2px] w-5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'rotate-45 translate-y-0 text-amber-400' : '-translate-y-1.5'
                }`} />
                {/* Middle Bar */}
                <span className={`absolute h-[2px] w-5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                }`} />
                {/* Bottom Bar */}
                <span className={`absolute h-[2px] w-5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                  isMenuOpen ? '-rotate-45 translate-y-0 text-amber-400' : 'translate-y-1.5'
                }`} />
              </div>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Glassmorphic Drawer Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-[#0d0d11]/95 backdrop-blur-2xl border-b border-amber-500/10 transition-all duration-300 ease-in-out origin-top ${
        isMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'
      }`}>
        <div className="px-5 pt-3 pb-8 space-y-1.5 text-xs uppercase font-black tracking-[0.12em]">
          {['about', 'services', 'why-us', 'faq'].map((link) => (
            <a 
              key={link}
              href={`#${link}`} 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
            >
              {link.replace('-', ' ')}
            </a>
          ))}
          
          <div className="pt-4 mt-2 border-t border-white/5">
            <a 
              href="#request-deployment" 
              onClick={() => setIsMenuOpen(false)} 
              className="block text-center px-4 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black tracking-widest shadow-lg shadow-amber-500/5 active:opacity-90"
            >
              Request Deployment
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}