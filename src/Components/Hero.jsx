import React from 'react';

export default function Hero({ setIsAiOpen }) {
  return (
    <header className="relative bg-[#0d0d11] text-white overflow-hidden py-28 lg:py-36 z-10 border-b border-amber-500/10 antialiased selection:bg-amber-500/30">
      
      {/* Structural Background Enhancements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/[0.02] rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Tactical Logistics Tag */}
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[10px] font-black tracking-[0.22em] uppercase bg-amber-500/5 text-amber-400 mb-8 border border-amber-500/20 backdrop-blur-md">
            <svg className="w-3.5 h-3.5 text-amber-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 00.806 1.946 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Premium Defense Logistics Across Ghana
          </span>
          
          {/* Premium Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-black tracking-[-0.04em] leading-[1.05] text-white uppercase">
            Security Begins With <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">
              Presence & Discipline
            </span>
          </h1>
          
          {/* Descriptive Copy */}
          <p className="mt-8 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed tracking-wide">
            Providing comprehensive, highly dependable tactical physical defense networks engineered precisely for residential compounds, individual safety, institutional systems, and high-risk commercial operations nationwide.
          </p>
          
          {/* Action Arrays */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto sm:max-w-none">
            
            {/* Primary Action */}
            <button 
              onClick={() => setIsAiOpen(true)} 
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black text-[11px] font-black uppercase tracking-widest transition-all duration-300 shadow-xl shadow-amber-500/5 text-center flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Consult AI Command Officer
            </button>
            
            {/* Secondary Action */}
            <a 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-[11px] font-black uppercase tracking-widest transition-all duration-300 text-center active:scale-[0.98]"
            >
              Explore Services
            </a>

          </div>
        </div>
      </div>
    </header>
  );
}