import React from 'react';

export default function AiShowcase({ aiSpeech, isAiAnalysing, queryAiHumanAdvisor }) {
  return (
    <section className="bg-gradient-to-b from-[#0d0d11] via-[#0f0f14] to-[#14141a] text-white py-20 lg:py-28 border-b border-amber-500/10 antialiased selection:bg-amber-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-b from-black/50 to-black/20 border border-white/5 rounded-3xl p-6 sm:p-10 lg:p-14 grid lg:grid-cols-12 gap-12 items-center relative overflow-hidden backdrop-blur-md">
          {/* Ambient Glow Mask */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/[0.03] rounded-full filter blur-[100px] pointer-events-none" />
          
          {/* Left Column: AI Humanoid Telemetry Feed */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
            <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-white/5 p-2 shadow-2xl bg-[#13131a]/90 flex items-center justify-center group">
              
              {/* Decorative Tech Rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-amber-500/20 animate-spin [animation-duration:40s]" />
              <div className="absolute inset-2 rounded-full border border-amber-500/30 border-t-transparent border-b-transparent animate-spin [animation-duration:15s]" />
              
              {/* Inner Display Terminal */}
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#181824] to-[#0d0d11] flex items-center justify-center overflow-hidden relative border border-white/5">
                {/* Modern Minimal AI Humanoid Vector */}
                <svg className="w-16 h-16 text-amber-500/90 filter drop-shadow-[0_0_12px_rgba(245,158,11,0.4)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                
                {/* Feed Overlay Status Badge */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[8px] font-black uppercase tracking-[0.25em] px-2.5 py-0.5 rounded-md backdrop-blur-md">
                  Live_Feed
                </div>
              </div>
              
              {/* Pulse System Node */}
              <span className="absolute bottom-2 right-2 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-4 border-[#0d0d11]"></span>
              </span>
            </div>

            <h4 className="mt-5 font-black tracking-wider text-sm uppercase text-white">Officer Leon</h4>
            <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.22em] mt-1.5 leading-none">AI Operations Humanoid</p>
          </div>

          {/* Right Column: Console Readout & Vectors */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-1.5">
              <span className="text-amber-500 font-black tracking-[0.22em] uppercase text-[10px] block">Instant Interactive Diagnostics</span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Let AI Blueprint Your Security Needs
              </h3>
            </div>

            {/* Readout Monitor Frame */}
            <div className="bg-[#07070a] border border-white/5 p-6 rounded-2xl min-h-[110px] flex items-center transition-all duration-300 relative overflow-hidden shadow-inner">
              <div className="absolute top-0 left-0 w-[2px] h-full bg-amber-500/40" />
              <p className={`text-slate-300 text-xs sm:text-sm leading-relaxed font-medium transition-all duration-300 ${
                isAiAnalysing ? 'animate-pulse text-amber-400 tracking-wide font-mono' : ''
              }`}>
                {isAiAnalysing ? "Analyzing target structural grid matrix..." : `"${aiSpeech}"`}
              </p>
            </div>

            {/* Tactical Vector Actions */}
            <div className="space-y-3.5">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-500 block">
                Select an operational vector for analysis:
              </p>
              <div className="flex flex-wrap gap-3">
                
                {/* Vector Button: Mining */}
                <button 
                  onClick={() => queryAiHumanAdvisor('mine')}
                  className="bg-white/[0.02] hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-slate-200 hover:text-amber-400 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-200 flex items-center gap-2.5 active:scale-[0.98]"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Industrial & Mining Parameters
                </button>

                {/* Vector Button: VIP */}
                <button 
                  onClick={() => queryAiHumanAdvisor('vip')}
                  className="bg-white/[0.02] hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-slate-200 hover:text-amber-400 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-200 flex items-center gap-2.5 active:scale-[0.98]"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  High-Profile VIP Contingency
                </button>

                {/* Vector Button: Residential */}
                <button 
                  onClick={() => queryAiHumanAdvisor('home')}
                  className="bg-white/[0.02] hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-slate-200 hover:text-amber-400 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-200 flex items-center gap-2.5 active:scale-[0.98]"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Secure Residential Compound
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}