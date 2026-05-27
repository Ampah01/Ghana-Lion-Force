import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-36 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-16 antialiased selection:bg-amber-500/20 selection:text-amber-900">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Mission Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <span className="text-amber-600 font-black tracking-[0.25em] text-[10px] sm:text-xs uppercase block">
            Operational Directive
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#0d0d11] leading-[1.1] uppercase">
            Committed to protecting people, property, and strategic assets.
          </h2>
          
          <div className="space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Our physical security systems are specifically architected to provide continuous, uncompromised tactical protection for infrastructures across Ghana. We cover premier residential compounds, critical corporate infrastructure, extraction zones, and complex institutional projects nationwide.
            </p>
            
            <div className="relative pl-6 border-l-2 border-amber-500/40 py-1">
              <p className="font-bold text-[#0d0d11] text-sm sm:text-base tracking-wide">
                With highly trained tactical units, rapid multi-channel response mechanisms, and rigorous operational tracking frameworks, we supply safety, absolute compliance, and absolute confidence.
              </p>
            </div>
          </div>
        </div>
        
        {/* Right Column: Strategic Objectives Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#0d0d11] to-[#14141a] p-6 sm:p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden border border-amber-500/10 backdrop-blur-md">
          {/* Internal ambient color node */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/[0.03] rounded-full filter blur-3xl pointer-events-none" />
          
          <h3 className="text-xs font-black tracking-[0.2em] text-amber-400 mb-8 uppercase">
            Core Security Mandates
          </h3>
          
          <div className="space-y-4">
            
            {/* Objective 01 */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/20 hover:bg-white/[0.04] transition-all duration-300 group flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-amber-500 group-hover:text-black">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-white text-[11px] uppercase tracking-wider">Proactive Presence</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Deterring external threats and breach vulnerabilities through structural static placements and synchronized dynamic patrol systems.</p>
              </div>
            </div>

            {/* Objective 02 */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/20 hover:bg-white/[0.04] transition-all duration-300 group flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-amber-500 group-hover:text-black">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-white text-[11px] uppercase tracking-wider">Asset Integrity Shielding</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Providing high-density physical protective structures over industrial complexes, logistics networks, and private compounds.</p>
              </div>
            </div>

            {/* Objective 03 */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/20 hover:bg-white/[0.04] transition-all duration-300 group flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-amber-500 group-hover:text-black">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-white text-[11px] uppercase tracking-wider">Rapid Crisis Intercept</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Maintaining continuous radio telemetry and automated alarm dispatch loops to isolate and suppress containment failures instantly.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}