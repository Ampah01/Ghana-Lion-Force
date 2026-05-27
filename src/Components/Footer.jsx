import React from 'react';

export default function Footer({ setLegalModal }) {
  return (
    <footer className="bg-[#0d0d11] text-slate-400 border-t border-amber-500/10 py-14 text-xs relative z-10 antialiased selection:bg-amber-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Brand Sign-off */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-500 shadow-md transition-all duration-300 group-hover:border-amber-500/60">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xs tracking-[0.15em] text-white uppercase group-hover:text-amber-400 transition-colors duration-300">
              Ghana Lion Force
            </span>
          </div>
        </a>

        {/* System Copyright Log */}
        <p className="text-slate-600 text-center text-[11px] font-medium tracking-wide md:order-none order-last">
          &copy; 2026 Ghana Lion Force Security Ltd. All strategic assets protected.
        </p>

        {/* Operational Legal Accessors */}
        <div className="flex items-center space-x-6 font-black uppercase tracking-[0.2em] text-[10px]">
          <button 
            onClick={() => setLegalModal('privacy')} 
            className="text-slate-400 hover:text-amber-400 transition-colors duration-200 focus:outline-none relative py-1 group"
          >
            Privacy Protocol
            <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-amber-500/60 transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </button>
          
          <span className="w-1 h-1 rounded-full bg-white/10" />

          <button 
            onClick={() => setLegalModal('terms')} 
            className="text-slate-400 hover:text-amber-400 transition-colors duration-200 focus:outline-none relative py-1 group"
          >
            Terms of Operations
            <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-amber-500/60 transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </button>
        </div>

      </div>
    </footer>
  );
}